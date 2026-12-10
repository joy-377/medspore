import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {hasDuplicateOptions} from './v28-option-normalization.mjs';

const letters = ['A', 'B', 'C', 'D'];
const pageSize = 25;
const escape = value => String(value ?? '').replace(/[&<>"']/g, c =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);
const isAsset = source => /^\/assets\/[a-z\d/_-]+\.(?:png|jpe?g|webp|svg|gif)$/i.test(source);
const safeLink = source => /^https:\/\//i.test(source || '');
export const questionFingerprint = question => createHash('sha256').update(JSON.stringify(question)).digest('hex');

function approved(entry,allowHistoricalRelease) {
  const date=new Date(entry.reviewedOn);
  const existingScope=allowHistoricalRelease && entry.publishedCommit==='93fdc57ef4b07df16bcf915a0c293d29993801b7' &&
    (entry.releaseBasis==='existing-public-text' && entry.approvedMedia?.length===0 ||
     entry.releaseBasis==='existing-public-attributed-media' && entry.approvedMedia?.length>0);
  return Number.isSafeInteger(entry.questionId) && entry.questionId > 0
    && /^[a-f0-9]{64}$/.test(entry.questionSha256)
    && (existingScope || Number.isFinite(date.getTime()) && date.toISOString().slice(0,10)===entry.reviewedOn
      && ['medical','rights','privacy'].every(key => typeof entry.evidence?.[key] === 'string' && entry.evidence[key].trim()));
}
function figure(media, reviewedPaths, exists, dimensions, releaseAlt) {
  if (!media) return '';
  assert(isAsset(media.src) && exists(media.src), 'Missing or unsafe figure path: ' + media.src);
  if (reviewedPaths) assert(reviewedPaths.has(media.src) && (media.credit || media.author)
    && (media.license || safeLink(media.reference)), 'Unapproved or unattributed figure: ' + media.src);
  const link = (href, title) => safeLink(href) ? ` <a href="${escape(href)}">${title}</a>` : '';
  const size = dimensions?.(media.src);
  const sizing = size ? ` width="${size[0]}" height="${size[1]}"` : '';
  return `<figure><img${sizing} loading="lazy" decoding="async" src="${escape(media.src)}" alt="${escape(releaseAlt?.[media.src] || media.alt || 'Medical teaching figure')}">
    <figcaption>${escape(media.caption)} ${escape(media.credit || media.author)} ${escape(media.license)}${link(media.source || media.reference,'Source')}${link(media.licenseUrl,'License')} ${escape(media.changes)}</figcaption></figure>`;
}
function item(question, topic, subject, review, exists, mediaDigest, dimensions) {
  const rationale = question.explanation || {};
  const options = Array.isArray(question.options) ? question.options : [];
  const details = Array.isArray(rationale.details) ? rationale.details : [];
  const ruleOut = Array.isArray(rationale.ruleOut) ? rationale.ruleOut : [];
  const validKey = Number.isInteger(question.correctIndex) && letters[question.correctIndex] && options[question.correctIndex];
  const text=value=>typeof value==='string'&&Boolean(value.trim());
  if (review) assert(text(question.prompt) && question.options?.length===4 && question.options.every(text)
    && !hasDuplicateOptions(question.options) && Number.isInteger(question.correctIndex) && letters[question.correctIndex]
    && text(rationale?.quick) && rationale.details?.length && rationale.details.every(text)
    && rationale.ruleOut?.length===3 && rationale.ruleOut.every(text),
  'Incomplete solved question: ' + question.questionId);
  const reviewedPaths = review ? new Set(review.approvedMedia || []) : null;
  const media=[question.media,rationale.media,...(rationale.visuals||[])].filter(Boolean);
  if (reviewedPaths) assert.deepEqual([...reviewedPaths].sort(),[...new Set(media.map(figure=>figure.src))].sort(),
    'Unapproved media inventory: '+question.questionId);
  for(const src of reviewedPaths || []){
    const expected=review.approvedMediaSha256?.[src];
    assert(isAsset(src)&&/^[a-f0-9]{64}$/.test(expected||'')&&mediaDigest?.(src)===expected,
      'Unapproved or changed media bytes: '+src);
  }
  const wrong = options.map((option,i) => ({option,i})).filter(row => row.i !== question.correctIndex);
  const practice = `/qbank/?subject=${encodeURIComponent(subject.id)}&amp;topic=${encodeURIComponent(question.topic)}`;
  const answer = validKey ? `<p><strong>Correct answer: ${letters[question.correctIndex]}. ${escape(options[question.correctIndex])}</strong></p>` : '';
  const wrongLabels = validKey ? wrong : [];
  return `<article id="q-${question.questionId}" class="v24-solved-item">
    <h2>${escape(question.prompt)}</h2>
    <p>${escape(review?subject.name:question.subject||subject.name)} · ${escape(topic)} · ${escape(question.subtopic || question.chapter)} · ${escape(question.level)} · ID ${question.questionId}</p>
    ${figure(question.media,reviewedPaths,exists,dimensions,review?.mediaAlt)}
    <ol type="A">${options.map(option=>`<li>${escape(option)}</li>`).join('')}</ol>
    ${answer}
    <h3>Quick Explanation</h3><p>${escape(rationale.quick)}</p>
    <h3>Detailed Explanation</h3>${details.map(line=>`<p>${escape(line)}</p>`).join('')}
    ${[rationale.media,...(rationale.visuals||[])].map(media=>figure(media,reviewedPaths,exists,dimensions,review?.mediaAlt)).join('')}
    <h3>Why Others Are Incorrect</h3>
    ${ruleOut.map((reason,j)=>{
      const choice=wrongLabels[j];
      return choice ? `<p><strong>${letters[choice.i]}. ${escape(choice.option)}</strong> ${escape(reason)}</p>` : `<p>${escape(reason)}</p>`;
    }).join('')}
    <p><a href="${practice}">Practice related MCQs</a></p></article>`;
}

export function buildSolved(options) {
  return buildLibrary(options, false);
}

export function buildPrivateSolved(options) {
  return buildLibrary(options, true);
}

async function buildLibrary({reviews=[],subjects,loadBank,exists,mediaDigest,emit,holdIds=[],dimensions,recordAnchor,allowHistoricalRelease=false}, privateMode) {
  if (!privateMode && !reviews.length) return [];
  const all = new Map(reviews.map((entry,order) => [entry.questionId,{entry,order}]));
  const held = new Set(holdIds);
  assert.equal(all.size,reviews.length,'Duplicate reviewed permanent ID');
  for (const entry of reviews) {
    assert(approved(entry,allowHistoricalRelease) && !held.has(entry.questionId), 'Missing approval or content hold: ' + entry.questionId);
  }
  const existingScope=reviews.some(entry=>entry.releaseBasis?.startsWith('existing-public-'));
  const subjectsIndex=[], routes=[], seen=new Set(), pending=[];
  const record=(route,title,description,body)=>{pending.push([route,title,description,body]);routes.push(route)};
  for (const subject of subjects) {
    const groups=new Map(), topics=[];
    for (const question of await loadBank(subject.id)) {
      const approval=all.get(question.questionId);
      if (!privateMode && !approval) continue;
      assert(Number.isSafeInteger(question.questionId) && question.questionId > 0 && !seen.has(question.questionId), 'Invalid or duplicate question ID');
      if (approval?.entry.releaseBasis==='existing-public-text') assert.equal(question.questionType,'text');
      if (!privateMode) assert.equal(questionFingerprint(question), approval.entry.questionSha256, 'Review fingerprint changed: ' + question.questionId);
      seen.add(question.questionId);
      assert(subject.topics.includes(question.topic) && /^[a-z0-9-]+$/i.test(question.topicId), 'Invalid approved topic');
      const group=groups.get(question.topicId)||{name:question.topic, rows:[]};
      assert.equal(group.name,question.topic,'Topic ID label conflict');
      group.rows.push({question,review:privateMode?null:approval.entry,order:privateMode?question.questionId:approval.order});
      groups.set(question.topicId,group);
    }
    const subjectRoute=`/solved-mcqs/${subject.slug}/`;
    for (const [id,{name,rows}] of groups) {
      const route=`${subjectRoute}${id.toLowerCase()}/`;
      const pageRoute=number=>number===1?route:`${route}page/${number}/`;
      rows.sort((a,b)=>a.order-b.order);
      const total=Math.ceil(rows.length/pageSize);
      for (let number=1;number<=total;number++) {
        const title=`${name} Solved MCQs · ${subject.name}${number>1?` · Page ${number}`:''}`;
        const pages=`<nav aria-label="Pagination">${number>1?`<a rel="prev" href="${pageRoute(number-1)}">Previous page</a> · `:''}Page ${number} of ${total}${number<total?` · <a rel="next" href="${pageRoute(number+1)}">Next page</a>`:''}</nav>`;
        const content=rows.slice((number-1)*pageSize,number*pageSize).map(({question,review})=>{
          recordAnchor?.(question.questionId,pageRoute(number));
          return item(question,name,subject,review,exists,mediaDigest,dimensions);
        }).join('');
        record(pageRoute(number),title,`${privateMode||existingScope?'Read the existing worked questions about':'Read reviewed worked questions about'} ${name} in ${subject.name}.${number>1?` Page ${number} of ${total}.`:''}`,
          `<nav aria-label="Breadcrumb"><a href="/solved-mcqs/">Solved MCQs</a> › <a href="${subjectRoute}">${escape(subject.name)}</a> › ${escape(name)}</nav>${pages}${content}${pages}`);
      }
      topics.push(`<li><a href="${route}">${escape(name)}</a> · ${rows.length} worked questions</li>`);
    }
    if(topics.length){
      subjectsIndex.push(`<li><a href="${subjectRoute}">${escape(subject.name)}</a></li>`);
      record(subjectRoute,`${subject.name} Solved MCQs`,`${privateMode||existingScope?'Worked topics':'Reviewed worked topics'} in ${subject.name}.`,
        `<nav aria-label="Breadcrumb"><a href="/solved-mcqs/">Solved MCQs</a></nav><ul>${topics.join('')}</ul>`);
    }
  }
  if (!privateMode) assert.equal(seen.size,all.size,'Unknown approved permanent ID');
  record('/solved-mcqs/','Solved MCQ Library','Read reviewed questions, answers, and explanations by subject.',
    `${privateMode?'<p>Private technical review. Includes held records for verification.</p>':''}<p>Read worked questions and explanations by subject.</p><ul>${subjectsIndex.join('')}</ul>`);
  assert.equal(new Set(routes).size,routes.length,'Duplicate solved route');
  for (const page of pending) emit(...page);
  return routes;
}

import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

const letters = ['A', 'B', 'C', 'D'];
const pageSize = 25;
const escape = value => String(value ?? '').replace(/[&<>"']/g, c =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);
const isAsset = source => /^\/assets\/[a-z\d/_-]+\.(?:png|jpe?g|webp|svg|gif)$/i.test(source);
const safeLink = source => /^https:\/\//i.test(source || '');
export const questionFingerprint = question => createHash('sha256').update(JSON.stringify(question)).digest('hex');

function approved(entry) {
  return Number.isSafeInteger(entry.questionId) && entry.questionId > 0
    && /^\d{4}-\d{2}-\d{2}$/.test(entry.reviewedOn)
    && /^[a-f0-9]{64}$/.test(entry.questionSha256)
    && ['medical','rights','privacy'].every(key => typeof entry.evidence?.[key] === 'string' && entry.evidence[key].trim());
}
function figure(media, reviewedPaths, exists) {
  if (!media) return '';
  assert(isAsset(media.src) && reviewedPaths.has(media.src) && exists(media.src)
    && (media.credit || media.author) && (media.license || safeLink(media.reference)),
    'Unapproved or unattributed figure: ' + media.src);
  const link = (href, title) => safeLink(href) ? ` <a href="${escape(href)}">${title}</a>` : '';
  return `<figure><img loading="lazy" decoding="async" src="${escape(media.src)}" alt="${escape(media.alt || 'Medical teaching figure')}">
    <figcaption>${escape(media.caption)} ${escape(media.credit || media.author)} ${escape(media.license)}${link(media.source || media.reference,'Source')}${link(media.licenseUrl,'License')} ${escape(media.changes)}</figcaption></figure>`;
}
function item(question, topic, subject, review, exists) {
  const rationale = question.explanation;
  assert(question.prompt?.trim() && question.options?.length === 4 && letters[question.correctIndex]
    && rationale?.quick && rationale.details?.length && rationale.ruleOut?.length === 3,
  'Incomplete solved question: ' + question.questionId);
  const reviewedPaths = new Set(review.approvedMedia || []);
  const wrong = question.options.map((option,i) => ({option,i})).filter(row => row.i !== question.correctIndex);
  const practice = `/qbank/?subject=${encodeURIComponent(subject.id)}&amp;topic=${encodeURIComponent(question.topic)}`;
  return `<article id="q-${question.questionId}" class="v24-solved-item">
    <h2>${escape(question.prompt)}</h2>
    <p>${escape(subject.name)} · ${escape(topic)} · ${escape(question.subtopic || question.chapter)} · ${escape(question.level)} · ID ${question.questionId}</p>
    ${figure(question.media,reviewedPaths,exists)}
    <ol type="A">${question.options.map(option=>`<li>${escape(option)}</li>`).join('')}</ol>
    <p><strong>Correct answer: ${letters[question.correctIndex]}. ${escape(question.options[question.correctIndex])}</strong></p>
    <h3>Quick Explanation</h3><p>${escape(rationale.quick)}</p>
    <h3>Detailed Explanation</h3>${rationale.details.map(line=>`<p>${escape(line)}</p>`).join('')}
    ${[rationale.media,...(rationale.visuals||[])].map(media=>figure(media,reviewedPaths,exists)).join('')}
    <h3>Why Others Are Incorrect</h3>
    ${wrong.map(({option,i},j)=>`<p><strong>${letters[i]}. ${escape(option)}</strong> ${escape(rationale.ruleOut[j])}</p>`).join('')}
    <p><a href="${practice}">Practice related MCQs</a></p></article>`;
}

export async function buildSolved({reviews,subjects,loadBank,exists,emit,holdIds=[]}) {
  if (!reviews.length) return [];
  const all = new Map(reviews.map((entry,order) => [entry.questionId,{entry,order}]));
  const held = new Set(holdIds);
  assert.equal(all.size,reviews.length,'Duplicate reviewed permanent ID');
  for (const entry of reviews) {
    assert(approved(entry) && !held.has(entry.questionId), 'Missing approval or content hold: ' + entry.questionId);
  }
  const subjectsIndex=[], routes=[], seen=new Set(), pending=[];
  const record=(route,title,description,body)=>{pending.push([route,title,description,body]);routes.push(route)};
  for (const subject of subjects) {
    const groups=new Map(), topics=[];
    for (const question of await loadBank(subject.id)) {
      const approval=all.get(question.questionId);
      if (!approval) continue;
      assert(!seen.has(question.questionId), 'Duplicate approved question in bank');
      assert.equal(questionFingerprint(question), approval.entry.questionSha256, 'Review fingerprint changed: ' + question.questionId);
      seen.add(question.questionId);
      assert(subject.topics.includes(question.topic) && /^[a-z0-9-]+$/i.test(question.topicId), 'Invalid approved topic');
      const group=groups.get(question.topicId)||{name:question.topic, rows:[]};
      assert.equal(group.name,question.topic,'Topic ID label conflict');
      group.rows.push({question,review:approval.entry,order:approval.order});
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
        const content=rows.slice((number-1)*pageSize,number*pageSize).map(({question,review})=>item(question,name,subject,review,exists)).join('');
        record(pageRoute(number),title,`Read reviewed worked questions about ${name} in ${subject.name}.`,
          `<nav aria-label="Breadcrumb"><a href="/solved-mcqs/">Solved MCQs</a> › <a href="${subjectRoute}">${escape(subject.name)}</a></nav>${pages}${content}${pages}`);
      }
      topics.push(`<li><a href="${route}">${escape(name)}</a> · ${rows.length} worked questions</li>`);
    }
    if(topics.length){
      subjectsIndex.push(`<li><a href="${subjectRoute}">${escape(subject.name)}</a></li>`);
      record(subjectRoute,`${subject.name} Solved MCQs`,`Reviewed worked topics in ${subject.name}.`,
        `<nav aria-label="Breadcrumb"><a href="/solved-mcqs/">Solved MCQs</a></nav><ul>${topics.join('')}</ul>`);
    }
  }
  assert.equal(seen.size,all.size,'Unknown approved permanent ID');
  record('/solved-mcqs/','Solved MCQ Library','Read reviewed questions, answers, and explanations by subject.',
    `<p>Read worked questions and explanations by subject.</p><ul>${subjectsIndex.join('')}</ul>`);
  assert.equal(new Set(routes).size,routes.length,'Duplicate solved route');
  for (const page of pending) emit(...page);
  return routes;
}

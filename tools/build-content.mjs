import {homeHero,subjectCard} from '../js/components/home-hero.js';
import {renderSubjectGuide,subjectScope} from '../js/features/subject-guide.js';
// Rebuild pre-rendered SEO pages after editing data/articles/*.json or subject registry.
// Requires Node.js 20+, no npm packages. Run: node tools/build-content.mjs
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import {subjects} from '../data/subjects/registry.js';
import {sitemapFiles} from './sitemaps.mjs';
import {buildSolved} from './build-solved.mjs';
import {readingMinutes,renderMedArticle} from '../js/features/article-view.js';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const buildArgs = process.argv.slice(2);
const splitSitemap = buildArgs.includes('--split-sitemap');
const args = buildArgs.filter(flag=>flag!=='--split-sitemap');
if (args.length && (args.length !== 2 || args[0] !== '--output-dir' || !args[1])) {
  throw new Error('Usage: node tools/build-content.mjs [--output-dir DIRECTORY] [--split-sitemap]');
}
const outputRoot = args.length ? path.resolve(args[1]) : root;
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const readOutput = p => fs.readFileSync(path.join(outputRoot, p), 'utf8');
const write = (p, s) => {
  const dest = path.join(outputRoot, p);
  fs.mkdirSync(path.dirname(dest), {recursive: true});
  fs.writeFileSync(dest, s);
};
const tpl=read('tools/page-shell.html').replace('%%THEME%%',read('tools/theme-init.js').trim()),base='https://medspore.pages.dev';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=p=>base+p;
const schema=(kind,data={})=>JSON.stringify({'@context':'https://schema.org','@type':kind,...data}).replace(/</g,'\\u003c');
function page(route,{title,description,preview,robots='index,follow',type='website',jsonld}={}){const canonical=url(route);let s=tpl.replaceAll('%%TITLE%%',esc(title||'MedSpore | Medical MCQ Practice')).replaceAll('%%DESCRIPTION%%',esc(description||'High-yield medical learning on MedSpore.')).replaceAll('%%ROBOTS%%',esc(robots)).replaceAll('%%CANONICAL%%',canonical).replaceAll('%%TYPE%%',type).replaceAll('%%PREVIEW%%',preview||'<h1>MedSpore</h1><p>Loading your learning workspace.</p>').replaceAll('%%JSONLD%%',jsonld||schema('WebPage',{name:title,url:canonical}));if(route==='/qbank/')s=s.replace('</head>','<link rel="modulepreload" href="/js/features/qbank.js"></head>');write(route==='/'?'index.html':route.slice(1)+'index.html',s)}
const articleDir=path.join(root,'data/articles');
const articleJson=fs.readdirSync(articleDir).filter(f=>f.endsWith('.json')&&f!=='index.json').sort();
const lastModified=new Map();
const meta=articleJson.map(file=>{const a=JSON.parse(fs.readFileSync(path.join(articleDir,file),'utf8'));if(!a.id||!a.slug||!a.title||!a.category||!a.subject)throw new Error(`Missing article fields: ${file}`);
 if(a.lastModified)lastModified.set(`/articles/${a.slug}/`,a.lastModified);
 return {id:a.id,slug:a.slug,title:a.title,category:a.category,subject:a.subject,preview:a.preview||'',...(a.clinicalReview?{clinicalReview:a.clinicalReview}:{}),readingMinutes:readingMinutes(a)};});
if(new Set(meta.map(x=>x.slug)).size!==meta.length||new Set(meta.map(x=>x.id)).size!==meta.length)throw new Error('Duplicate article ID or slug');
write('data/articles/index.json',JSON.stringify(meta,null,2)+'\n');
const eligibility=JSON.parse(read('tools/solved-eligibility.json'));
const baselineHolds=JSON.parse(read('tools/baselines/known-question-defects.json'));
const STATIC=['/','/articles/','/notes/','/flashcards/','/pyq/','/help/'];
const articleGroups = [...new Set(meta.map(article=>article.category))].map((category,index)=>({
  category, anchor:`article-category-${index+1}`, articles:meta.filter(article=>article.category===category),
}));
const articleIndexPreview = `<h1>Medical Articles &amp; Clinical Tips</h1>
  <p>Browse ${meta.length} study articles by subject, clinical topic and exam strategy.</p>
  <nav aria-label="Article categories"><ul>${articleGroups.map(group=>`<li><a href="#${group.anchor}">${esc(group.category)}</a></li>`).join('')}</ul></nav>
  ${articleGroups.map(group=>`<section id="${group.anchor}"><h2>${esc(group.category)}</h2>
    <div class="article-grid">${group.articles.map(article=>`<article class="card v27-article-card v25-accent v25-${['blue','teal','violet','gold'][articleGroups.indexOf(group)%4]}"><h3><a href="/articles/${esc(article.slug)}/">${esc(article.title)}</a></h3><p>${esc(article.preview)}</p></article>`).join('')}</div>
  </section>`).join('')}`;

const basic={
 '/':{title:'MedSpore | Medical MCQs, NEET PG & INI-CET Practice',description:'Medical MCQs, subject-wise practice, timed mock tests, clinical reading and free study notes.',preview:`<div class="v24-home v24-public-home">
   ${homeHero({total:subjects.reduce((sum,subject)=>sum+subject.sampleCount,0),subjectCount:subjects.length})}
   <section class="v26-public-learning" aria-label="Study tools"><a class="btn secondary" href="/qbank/">Create Custom Test</a><a class="btn secondary" href="/tests/">Mock Tests</a><a class="btn secondary" href="/articles/">Medical Articles</a><a class="btn secondary" href="/study-library/">Study Library</a></section>
   <section id="subjects"><h2 class="v24-section-title">Explore MBBS Subjects</h2><div class="v24-subjects">${subjects.map(subject=>subjectCard(subject)).join('')}</div></section>
   <footer class="ms-public-links"><a href="/editorial-policy/">Editorial Policy</a><a href="/medical-disclaimer/">Medical Disclaimer</a><a href="/image-credits/">Image Credits</a><a href="/about.html">About</a><a href="/contact.html">Contact</a><a href="/privacy-policy.html">Privacy</a><a href="/terms.html">Terms</a></footer>
 </div>`,jsonld:schema('WebSite',{name:'MedSpore',url:base,description:'Free medical exam learning workspace'})},
 '/articles/':{title:'Medical Articles & Clinical Tips | MedSpore',description:'Read organized clinical tips, medical signs, exam strategy and high-yield educational explanations.',preview:articleIndexPreview},
 '/notes/':{title:'Free Medical Notes | MedSpore',description:'Organized study notes on common medical topics.',preview:`<h1>Free Medical Notes</h1><p>Use short notes to prepare for a question set or record what a missed question taught you.</p><h2>Make a useful revision note</h2><ol><li>Write the clue that changed your answer.</li><li>Record why the closest alternative did not fit the same clue.</li><li>Return to the topic from the <a href="/qbank/">question builder</a> and try a new question before rereading the note.</li></ol><p>Find longer reading in <a href="/articles/">Medical Articles</a>.</p>`},
 '/flashcards/':{title:'Medical Flashcards & Mnemonics | MedSpore',description:'Memorize medical concepts with concise flashcards and mnemonics.',preview:`<h1>Medical Flashcards &amp; Mnemonics</h1><h2>Use a card for active recall</h2><ol><li>Read the prompt and say the answer before flipping the card.</li><li>When recall is incomplete, write a shorter prompt that targets the missing detail.</li><li>Return later and use a <a href="/qbank/">practice question</a> to check whether you can use the idea in context.</li></ol><p>For longer reading, browse <a href="/articles/">Medical Articles</a>.</p>`},
 '/pyq/':{title:'NEET PG & INI-CET Previous-Year Questions | MedSpore',description:'Verified past-paper questions, when published, will be organized by exam and year.',preview:'<h1>Previous-Year Questions</h1><p>Official or verified exam questions are not yet included; MedSpore will not misrepresent sample practice as actual past papers.</p><h2>Prepare with practice material</h2><ul><li><a href="/mock-tests/neet-pg/">NEET PG practice mocks</a></li><li><a href="/mock-tests/ini-cet/">INI-CET practice mocks</a></li><li><a href="/qbank/">Build a subject practice test</a></li></ul>'},
 '/help/':{title:'Help & FAQ | MedSpore',description:'Help, installation guidance and support for MedSpore medical learning.',preview:'<h1>MedSpore Help</h1><p>Questions about practice sessions, installation, progress, or reporting an error? Contact <a href="mailto:injoy3707@gmail.com">support</a>.</p>'},
};
for(const [route,details] of Object.entries(basic))page(route,details);
for(const s of subjects){const qs=(await import(`../data/subjects/${s.id}.js`)).default;const topicCounts=new Map();for(const q of qs)topicCounts.set(q.topic,(topicCounts.get(q.topic)||0)+1);const preview=`<nav aria-label="Breadcrumb"><a href="/">MedSpore</a> › Subjects</nav><h1>${esc(s.name)} — Medical MCQs</h1><p>Practise ${qs.length} questions across ${s.topics.length} subject topic groups. Each MCQ includes explanation and incorrect-option analysis.</p><p><a href="/qbank/?subject=${encodeURIComponent(s.id)}">Build a ${esc(s.name)} practice test</a></p>${renderSubjectGuide(s,meta)}<p><a href="/study-library/#${esc(s.slug)}">Browse the public study directory</a></p><h2>Topic outline</h2><ul>${s.topics.map(t=>`<li><a href="${(topicCounts.get(t)||0)>=10?`/topics/${s.slug}/${s.topics.indexOf(t)+1}/`:`/qbank/?subject=${encodeURIComponent(s.id)}&amp;topic=${encodeURIComponent(t)}`}"><strong>${esc(t)}</strong></a>${s.chapters[t]?.length?': '+esc(s.chapters[t].slice(0,5).join(', ')):''}</li>`).join('')}</ul><h2>Sample clinical questions</h2>${qs.slice(0,4).map(q=>`<article><h3>${esc(q.topic)} · ${esc(q.level)}</h3><p>${esc(q.prompt)}</p><p><a href="/question/?id=${q.id}">Practise and view explanation</a></p></article>`).join('')}<p>Use this educational material for exam revision; clinical decisions should follow appropriate current professional guidance.</p>`;page(`/subjects/${s.slug}/`,{title:`${s.name} MCQs by Topic | MedSpore`,description:subjectScope(s.id)||`Explore ${s.name} topics and practice questions on MedSpore.`,preview,jsonld:schema('CollectionPage',{name:`${s.name} question practice`,url:url(`/subjects/${s.slug}/`)})})}
for(const a of meta){const obj=JSON.parse(read(`data/articles/${a.slug}.json`));const route=`/articles/${obj.slug}/`;page(route,{title:`${obj.title} | MedSpore`,description:obj.preview,preview:renderMedArticle(obj,meta,{interactive:false}),type:'article',jsonld:schema('Article',{headline:obj.title,description:obj.preview,mainEntityOfPage:url(route),publisher:{'@type':'Organization',name:'MedSpore',url:base},isAccessibleForFree:true,...(obj.lastModified?{dateModified:obj.lastModified}:{})})})}
const noindex=['instructions','daily','qbank','tests','exam','practice','question','result','review','insights','profile','saved','mistakes','history','settings'];for(const p of noindex)page(`/${p}/`,{title:`${p[0].toUpperCase()+p.slice(1)} | MedSpore`,description:'Personalized learning workspace on MedSpore.',robots:'noindex,follow'});
const missingPage={title:'Page not found | MedSpore',description:'The requested page does not exist.',robots:'noindex,follow',
 preview:'<h1>Page not found</h1><p>The address may have changed. Return to <a href="/">MedSpore</a> or browse <a href="/articles/">medical articles</a> and <a href="/qbank/">question practice</a>.</p>'};
page('/404/',missingPage);
const notFound=readOutput('404/index.html').replace('<script type="module" src="/js/main.js"></script>','');
write('404/index.html',notFound);
write('404.html',notFound);
// Retain dynamic stable ID routing rather than creating tens of thousands of HTML files.
const extra=[];
const topicReview = {
  'anatomy:General Anatomy':'Sketch a long bone and compare the terms used for the shaft, growing end and surrounding layers. Then choose a chapter and revise one structure at a time.',
  'physiology:Cardiovascular Physiology':'Draw the axes of a pressure–volume loop from memory before reviewing the answers. For each question, identify the variable the stem asks you to change.',
  'pathology:Cell Injury & Cellular Adaptations':'Put reversible injury, irreversible injury and adaptation in separate columns. Compare the mechanism and visual clues in each question.',
  'psm:Screening for Disease':'For a screening problem, draw a two-by-two table and label its rows and columns. Explain each calculated result in the context of the population in the question.',
  'radiology:Chest Imaging':'Describe the projection and visible findings before proposing an interpretation. Compare the supplied answers against one feature at a time.',
  'dermatology:Basic Dermatology & Skin Lesions':'Describe the lesion shape, surface and distribution before trying to name the condition. Use image questions to compare descriptions, then check the rationale.',
};
function renderTopicReview(subject,topic){
  const advice=topicReview[`${subject.id}:${topic}`];
  return advice?`<nav aria-label="Breadcrumb"><a href="/">MedSpore</a> › <a href="/subjects/${subject.slug}/">${esc(subject.name)}</a></nav>
    <h2>Revision approach</h2><p>${esc(advice)}</p>`:'';
}
function staticPage(route,title,description,body){page(route,{title,description,preview:`<article class="reading ms-public-article"><h1>${esc(title.replace(/ \| MedSpore$/,''))}</h1>${body}</article><footer class="ms-public-links" aria-label="Site information"><a href="/about.html">About</a><a href="/privacy-policy.html">Privacy</a><a href="/terms.html">Terms</a><a href="/contact.html">Contact</a><a href="/editorial-policy/">Editorial Policy</a><a href="/medical-disclaimer/">Medical Disclaimer</a><a href="/image-credits/">Image Credits</a></footer>`});const p=route.slice(1)+'index.html';write(p,readOutput(p).replace('<script type="module" src="/js/main.js"></script>',''));extra.push(route)}
for(const s of subjects){const qs=(await import(`../data/subjects/${s.id}.js`)).default;for(const [i,t] of s.topics.entries()){const pool=qs.filter(q=>q.topic===t);if(pool.length<10)continue;const route=`/topics/${s.slug}/${i+1}/`;staticPage(route,`${t} MCQ Practice — ${s.name} | MedSpore`,`Explore ${pool.length} ${s.name} revision questions about ${t}.`, `${renderTopicReview(s,t)}<p>${pool.length} practice questions, including ${pool.filter(q=>q.questionType==='image').length} image questions.</p><h2>Study outline</h2><ul>${(s.chapters[t]||[]).map(c=>`<li>${esc(c)}</li>`).join('')}</ul><h2>Practice examples</h2>${pool.slice(0,3).map(q=>`<section><h3>${esc(q.prompt)}</h3><p>${esc(q.options.join(' · '))}</p><a href="/question/?id=${encodeURIComponent(q.id)}">Check answer and explanation</a></section>`).join('')}<p><a href="/qbank/?subject=${encodeURIComponent(s.id)}&amp;topic=${encodeURIComponent(t)}">Practice this topic</a> · <a href="/subjects/${s.slug}/">All ${esc(s.name)} topics</a></p>`);}}
for(const [exam,count,duration,sections,correct,wrong] of [['NEET PG',180,210,5,4,-1],['INI-CET',200,180,4,1,'−1/3']]){const slug=exam.toLowerCase().replaceAll(' ','-');staticPage(`/mock-tests/${slug}/`,`${exam} Mock Tests | MedSpore`,`Practice ten fixed ${exam} mock tests with explanations and score review.`,`<p>Ten fixed full-length practice tests, each with ${count} questions, ${duration} minutes and ${sections} timed sections. Scoring: +${correct} correct, ${wrong} incorrect, zero skipped.</p><p>These are original educational simulations, not official past papers. ${exam==='INI-CET'?'Single-best-answer items only; multiple-correct questions are not simulated.':''}</p><p><a href="/tests/">Open Test Series</a></p>`)}
staticPage('/image-based-mcqs/','Image-based Medical MCQs | MedSpore','7,336 medical image questions with local assets and credits.',`<p>Choose image-only practice across 19 medical subjects. Images are hosted locally with attribution records.</p><ul>${subjects.map(s=>`<li><a href="/subjects/${s.slug}/">${esc(s.name)}</a> — ${s.imageCount} image MCQs</li>`).join('')}</ul><a href="/qbank/?type=image">Start Image-only Custom Practice</a>`);
staticPage('/daily-mcq/','Daily Medical MCQs | MedSpore','Ten fixed daily medical revision questions.', '<p>Ten questions each day on Indian Standard Time, with mixed difficulty and visual practice. Answers and explanations are revealed after answering.</p><a href="/daily/">Start Daily Dose</a>');
staticPage('/medical-disclaimer/','Medical Disclaimer | MedSpore','Educational study material and limitations.', '<p>MedSpore is for medical examination education, not individual diagnosis or treatment. Question banks underwent AI-assisted editorial review; independent clinician validation is not represented. Use current clinical guidance for patient care. Report suspected errors through the contact page.</p>');
staticPage('/editorial-policy/','Editorial & Correction Policy | MedSpore','How MedSpore classifies educational content, handles corrections and reviews public materials.', `<h2>What the bank contains</h2><p>The question bank contains educational practice items, including material carried forward from the earlier study site. It is not a verified past-paper archive. Automated validation checks record structure, IDs, mappings and attribution. Editorial status describes the work recorded for an item. A separate documented clinical review is required to establish independent review.</p>
<h2>Reporting a correction</h2><p>After revealing an answer, copy the permanent question ID, then <a href="mailto:injoy3707@gmail.com?subject=MedSpore%20correction">email MedSpore</a>. Include the question ID or article URL, the issue and a relevant reference when possible. Please leave patient information out of your report.</p>
<h2>Publication review</h2><p>The public worked-question library requires documented medical, image-rights and privacy review before new questions are published. Images and illustrations are separately credited. <a href="/image-credits/">Read about image credits</a> or see the <a href="/medical-disclaimer/">medical disclaimer</a>.</p>`);
staticPage('/image-credits/','Image Credits & Copyright | MedSpore','Attribution and copyright information for local educational images.', '<p>Image credits are available on individual questions, with source, author and license where recorded. Locally hosted copies preserve access if original URLs change. A copyright or privacy concern can be reported with image or question ID through <a href="/contact.html">Contact</a>.</p><p><a href="/data/image-credits.json">Machine-readable question-image attribution registry</a></p>');
const solvedRoutes=await buildSolved({
  reviews:eligibility.accepted,subjects,
  loadBank:async id=>(await import(`../data/subjects/${id}.js`)).default,
  exists:src=>fs.existsSync(path.join(root,src)),
  emit:staticPage,
  holdIds:[...baselineHolds.duplicateOptions,...baselineHolds.incompleteSubtopic],
});
// Static discovery route, also linked from the hydrated app. No eligibility gate bypass.
const topicRoutes=new Set(extra.filter(route=>route.startsWith('/topics/')));
const reviewedSubjects=new Set(solvedRoutes.filter(route=>/^\/solved-mcqs\/[^/]+\/$/.test(route)));
staticPage('/study-library/','Medical Study Library | MedSpore','Browse public subject, topic and article pages on MedSpore.',
  `<p>Explore the public study guides and medical articles. Interactive practice is available separately.</p>
  <p><a href="/articles/">All medical articles</a> · <a href="/image-based-mcqs/">Image-based practice</a></p>
  ${solvedRoutes.includes('/solved-mcqs/')?'<p><a href="/solved-mcqs/">Reviewed solved MCQ library</a></p>':''}
  <div class="v27-study-directory">${subjects.map(subject=>`<section id="${esc(subject.slug)}"><h2><a href="/subjects/${esc(subject.slug)}/">${esc(subject.name)}</a></h2>
  ${reviewedSubjects.has('/solved-mcqs/'+subject.slug+'/')?`<p><a href="/solved-mcqs/${esc(subject.slug)}/">Reviewed solved MCQs</a></p>`:''}
  <ul>${subject.topics.map((topic,i)=>({topic,route:'/topics/'+subject.slug+'/'+(i+1)+'/'})).filter(item=>topicRoutes.has(item.route)).map(item=>`<li><a href="${item.route}">${esc(item.topic)}</a></li>`).join('')}</ul></section>`).join('')}</div>`);
// Append real links between existing topics and reviewed solved topic pages, when available.
for(const subject of subjects){
  const bank=(await import(`../data/subjects/${subject.id}.js`)).default;
  for(const [i,topic] of subject.topics.entries()){
    const route=`/topics/${subject.slug}/${i+1}/`;
    if(!topicRoutes.has(route))continue;
    const id=bank.find(q=>q.topic===topic)?.topicId;
    const solved=typeof id==='string'?`/solved-mcqs/${subject.slug}/${id.toLowerCase()}/`:'';
    const file=route.slice(1)+'index.html';
    const link=`<p><a href="/study-library/#${esc(subject.slug)}">Study directory</a>${solvedRoutes.includes(solved)?` · <a href="${solved}">Read reviewed solved MCQs for this topic</a>`:''}</p>`;
    write(file,readOutput(file).replace('</article><footer',()=>link+'</article><footer'));
  }
}

const urls=[...STATIC,...extra,...subjects.map(s=>`/subjects/${s.slug}/`),...meta.map(a=>`/articles/${a.slug}/`),'/about.html','/contact.html','/privacy-policy.html','/terms.html'];
for(const [file,contents] of sitemapFiles(urls,{split:splitSitemap,lastModified}))write(file,contents);
console.log(`Built ${urls.length} indexable URLs, ${subjects.length} subjects and ${meta.length} articles`);

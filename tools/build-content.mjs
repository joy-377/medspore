import {createHash} from 'node:crypto';
import {buildLegal} from './build-legal.mjs';
import {homeHero,subjectCard} from '../js/components/home-hero.js';
import {renderSubjectGuide,subjectScope} from '../js/features/subject-guide.js';
// Rebuild pre-rendered SEO pages after editing data/articles/*.json or subject registry.
// Requires Node.js 20+, no npm packages. Run: node tools/build-content.mjs
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import {subjects} from '../data/subjects/registry.js';
import {sitemapFiles} from './sitemaps.mjs';
import {buildPrivateSolved,buildSolved} from './build-solved.mjs';
import {assetDimensions} from './image-dimensions.mjs';
import {readingMinutes,renderMedArticle} from '../js/features/article-view.js';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const buildArgs = process.argv.slice(2);
const splitFlags=buildArgs.filter(flag=>['--split-sitemap','--flat-sitemap'].includes(flag));
if(splitFlags.length>1)throw new Error('Choose one sitemap mode');
const splitSitemap = splitFlags[0]!=='--flat-sitemap';
const args = buildArgs.filter(flag=>!splitFlags.includes(flag));
if (args.length && (args.length !== 2 || !['--output-dir','--private-preview'].includes(args[0]) || !args[1])) {
  throw new Error('Usage: node tools/build-content.mjs [--output-dir DIRECTORY | --private-preview DIRECTORY] [--split-sitemap|--flat-sitemap]');
}
const privateMode=args[0]==='--private-preview';
const dest=args.length?path.resolve(args[1]):root;
if(privateMode){
  // Resolve aliases before checking containment, including a new final component.
  const target=fs.existsSync(dest)?fs.realpathSync(dest):path.join(fs.realpathSync(path.dirname(dest)),path.basename(dest));
  const checkout=fs.realpathSync(root);
  const inside=(parent,child)=>child===parent||child.startsWith(parent+path.sep);
  if(inside(checkout,target)||inside(target,checkout)||fs.existsSync(target)&&fs.readdirSync(target).length){
    throw new Error('Private output requires a fresh directory outside the source checkout.');
  }
}
const outputRoot=privateMode?path.join(dest,'site'):dest;
const projectionFile=path.join(root,'tools/projected-release.json');
const projection=fs.existsSync(projectionFile)?JSON.parse(fs.readFileSync(projectionFile,'utf8')):null;
const dimensions=privateMode||projection?assetDimensions(root):undefined;
const intendedPages=new Set(), anchors={};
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
function page(route,{title,description,preview,robots='index,follow',type='website',jsonld}={}){if(privateMode)intendedPages.add(route);const canonical=url(route);let s=tpl.replaceAll('%%TITLE%%',esc(title||'MedSpore | Medical MCQ Practice')).replaceAll('%%DESCRIPTION%%',esc(description||'High-yield medical learning on MedSpore.')).replaceAll('%%ROBOTS%%',esc(privateMode?'noindex,nofollow':robots)).replaceAll('%%CANONICAL%%',canonical).replaceAll('%%TYPE%%',type).replaceAll('%%PREVIEW%%',preview||'<h1>MedSpore</h1><p>Loading your learning workspace.</p>').replaceAll('%%JSONLD%%',jsonld||schema('WebPage',{name:title,url:canonical}));if(privateMode)s=s.replace('<html lang="en">','<html lang="en" data-private-preview>');if(route==='/qbank/')s=s.replace('</head>','<link rel="modulepreload" href="/js/features/qbank.js"></head>');write(route==='/'?'index.html':route.slice(1)+'index.html',s)}
const articleDir=path.join(root,'data/articles');
const articleJson=fs.readdirSync(articleDir).filter(f=>f.endsWith('.json')&&f!=='index.json').sort();
const lastModified=new Map();
const meta=articleJson.map(file=>{const a=JSON.parse(fs.readFileSync(path.join(articleDir,file),'utf8'));if(!a.id||!a.slug||!a.title||!a.category||!a.subject)throw new Error(`Missing article fields: ${file}`);
 if(a.lastModified&&!a.clinicalReview)lastModified.set(`/articles/${a.slug}/`,a.lastModified);
 return {id:a.id,slug:a.slug,title:a.title,category:a.category,subject:a.subject,preview:a.preview||'',...(a.clinicalReview?{clinicalReview:a.clinicalReview}:{}),readingMinutes:readingMinutes(a)};});
if(projection)meta.push(...projection.heldArticleRoutes);
if(new Set(meta.map(x=>x.slug)).size!==meta.length||new Set(meta.map(x=>x.id)).size!==meta.length)throw new Error('Duplicate article ID or slug');
write('data/articles/index.json',JSON.stringify(projection?meta.filter(article=>!article.clinicalReview):meta,null,2)+'\n');
const eligibility=JSON.parse(read('tools/solved-eligibility.json'));
const historicTopics=new Set(projection?.topicRoutes||[]);
const imageCount=subjects.reduce((total,subject)=>total+subject.imageCount,0);
const baselineHolds=JSON.parse(read('tools/baselines/known-question-defects.json'));
const STATIC=['/','/articles/','/notes/','/flashcards/','/pyq/','/help/'];
const indexableArticles=meta.filter(article=>!article.clinicalReview);
const listedArticles=privateMode?meta:indexableArticles;
const articleGroups = [...new Set(listedArticles.map(article=>article.category))].map((category,index)=>({
  category, anchor:`article-category-${index+1}`, articles:listedArticles.filter(article=>article.category===category),
}));
const articleIndexPreview = `<h1>Medical Articles &amp; Clinical Tips</h1>
  <p>Browse ${listedArticles.length} study articles by subject, clinical topic and exam strategy.</p>
  <nav aria-label="Article categories"><ul>${articleGroups.map(group=>`<li><a href="#${group.anchor}">${esc(group.category)}</a></li>`).join('')}</ul></nav>
  ${articleGroups.map(group=>`<section id="${group.anchor}"><h2>${esc(group.category)}</h2>
    <div class="article-grid">${group.articles.map(article=>`<article class="card v27-article-card v25-accent v25-${['blue','teal','violet','gold'][articleGroups.indexOf(group)%4]}"><h3><a href="/articles/${esc(article.slug)}/">${esc(article.title)}</a></h3><p>${esc(article.preview)}</p></article>`).join('')}</div>
  </section>`).join('')}`;

const basic={
 '/':{title:'MedSpore | Medical MCQs, NEET PG & INI-CET Practice',description:'Medical MCQs, subject-wise practice, timed mock tests, clinical reading and free study notes.',preview:`<div class="v24-home v24-public-home">
   ${homeHero({total:subjects.reduce((sum,subject)=>sum+subject.sampleCount,0),subjectCount:subjects.length})}${privateMode?'<p><a href="/solved-mcqs/">Private solved MCQ library</a></p>':''}
   <section class="v26-public-learning" aria-label="Study tools"><a class="btn secondary" href="/qbank/">Create Custom Test</a><a class="btn secondary" href="/tests/">Mock Tests</a><a class="btn secondary" href="/articles/">Medical Articles</a><a class="btn secondary" href="/study-library/">Study Library</a></section>
   <section id="subjects"><h2 class="v24-section-title">Explore MBBS Subjects</h2><div class="v24-subjects">${subjects.map(subject=>subjectCard(subject)).join('')}</div></section>
   <footer class="ms-public-links"><a href="/editorial-policy/">Editorial Policy</a><a href="/medical-disclaimer/">Medical Disclaimer</a><a href="/image-credits/">Image Credits</a><a href="/about/">About</a><a href="/contact/">Contact</a><a href="/privacy-policy/">Privacy</a><a href="/terms/">Terms</a></footer>
 </div>`,jsonld:schema('WebSite',{name:'MedSpore',url:base,description:'Free medical exam learning workspace'})},
 '/articles/':{title:'Medical Articles & Clinical Tips | MedSpore',description:'Read organized clinical tips, medical signs, exam strategy and high-yield educational explanations.',preview:articleIndexPreview},
 '/notes/':{title:'Free Medical Notes | MedSpore',description:'Organized study notes on common medical topics.',preview:`<h1>Free Medical Notes</h1><p>Use short notes to prepare for a question set or record what a missed question taught you.</p><h2>Make a useful revision note</h2><ol><li>Write the clue that changed your answer.</li><li>Record why the closest alternative did not fit the same clue.</li><li>Return to the topic from the <a href="/qbank/">question builder</a> and try a new question before rereading the note.</li></ol><p>Find longer reading in <a href="/articles/">Medical Articles</a>.</p>`},
 '/flashcards/':{title:'Medical Flashcards & Mnemonics | MedSpore',description:'Memorize medical concepts with concise flashcards and mnemonics.',preview:`<h1>Medical Flashcards &amp; Mnemonics</h1><h2>Use a card for active recall</h2><ol><li>Read the prompt and say the answer before flipping the card.</li><li>When recall is incomplete, write a shorter prompt that targets the missing detail.</li><li>Return later and use a <a href="/qbank/">practice question</a> to check whether you can use the idea in context.</li></ol><p>For longer reading, browse <a href="/articles/">Medical Articles</a>.</p>`},
 '/pyq/':{title:'NEET PG & INI-CET Previous-Year Questions | MedSpore',description:'Verified past-paper questions, when published, will be organized by exam and year.',preview:'<h1>Previous-Year Questions</h1><p>Official or verified exam questions are not yet included; MedSpore will not misrepresent sample practice as actual past papers.</p><h2>Prepare with practice material</h2><ul><li><a href="/mock-tests/neet-pg/">NEET PG practice mocks</a></li><li><a href="/mock-tests/ini-cet/">INI-CET practice mocks</a></li><li><a href="/qbank/">Build a subject practice test</a></li></ul>'},
 '/help/':{title:'Help & FAQ | MedSpore',description:'Help, installation guidance and support for MedSpore medical learning.',preview:'<h1>MedSpore Help</h1><p>Questions about practice sessions, installation, progress, or reporting an error? Contact <a href="mailto:injoy3707@gmail.com">support</a>.</p>'},
};
for(const [route,details] of Object.entries(basic))page(route,details);
for(const s of subjects){const qs=(await import(`../data/subjects/${s.id}.js`)).default;const topicCounts=new Map();for(const q of qs)topicCounts.set(q.topic,(topicCounts.get(q.topic)||0)+1);const preview=`<nav aria-label="Breadcrumb"><a href="/">MedSpore</a> › Subjects</nav><h1>${esc(s.name)} — Medical MCQs</h1><p>Practise ${qs.length} questions across ${s.topics.length} subject topic groups. Each MCQ includes explanation and incorrect-option analysis.</p><p><a href="/qbank/?subject=${encodeURIComponent(s.id)}">Build a ${esc(s.name)} practice test</a></p>${renderSubjectGuide(s,meta)}<p><a href="/study-library/#${esc(s.slug)}">Browse the public study directory</a></p><h2>Topic outline</h2><ul>${s.topics.map(t=>`<li><a href="${(topicCounts.get(t)||0)>=10?`/topics/${s.slug}/${s.topics.indexOf(t)+1}/`:`/qbank/?subject=${encodeURIComponent(s.id)}&amp;topic=${encodeURIComponent(t)}`}"><strong>${esc(t)}</strong></a>${s.chapters[t]?.length?': '+esc(s.chapters[t].slice(0,5).join(', ')):''}</li>`).join('')}</ul><h2>Put your revision into practice</h2><p>Choose a topic from the outline, then select an answer before reading its rationale. Record one clue that helped you distinguish the correct answer from the closest alternative.</p><p>Use this educational material for exam revision; clinical decisions should follow appropriate current professional guidance.</p>`;page(`/subjects/${s.slug}/`,{title:`${s.name} MCQs by Topic | MedSpore`,description:subjectScope(s.id)||`Explore ${s.name} topics and practice questions on MedSpore.`,preview,jsonld:schema('CollectionPage',{name:`${s.name} question practice`,url:url(`/subjects/${s.slug}/`)})})}
for(const a of meta){const obj=projection&&a.clinicalReview?a:JSON.parse(read(`data/articles/${a.slug}.json`));const route=`/articles/${obj.slug}/`;page(route,{title:`${obj.title} | MedSpore`,description:obj.preview,preview:projection&&obj.clinicalReview
  ?`<article><h1>${esc(obj.title)}</h1><p>This article is unavailable while its content is under review.</p><p><a href="/articles/">Browse medical articles</a></p></article>`
  :renderMedArticle(obj,listedArticles,{interactive:false,privatePreview:privateMode}),robots:obj.clinicalReview?'noindex,follow':'index,follow',type:'article',jsonld:schema('Article',{headline:obj.title,description:obj.preview,mainEntityOfPage:url(route),publisher:{'@type':'Organization',name:'MedSpore',url:base},isAccessibleForFree:true,...(obj.lastModified?{dateModified:obj.lastModified}:{})})});
if(projection&&obj.clinicalReview){
 const file=route.slice(1)+'index.html';
 write(file,readOutput(file).replace('<script type="module" src="/js/main.js"></script>',''));
}}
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
function staticPage(route,title,description,body){page(route,{title,description,preview:`<article class="reading ms-public-article"><h1>${esc(title.replace(/ \| MedSpore$/,''))}</h1>${body}</article><footer class="ms-public-links" aria-label="Site information"><a href="/about/">About</a><a href="/privacy-policy/">Privacy</a><a href="/terms/">Terms</a><a href="/contact/">Contact</a><a href="/editorial-policy/">Editorial Policy</a><a href="/medical-disclaimer/">Medical Disclaimer</a><a href="/image-credits/">Image Credits</a></footer>`});const p=route.slice(1)+'index.html';write(p,readOutput(p).replace('<script type="module" src="/js/main.js"></script>',''));extra.push(route)}
for(const s of subjects){const qs=(await import(`../data/subjects/${s.id}.js`)).default;for(const [i,t] of s.topics.entries()){const pool=qs.filter(q=>q.topic===t);const route=`/topics/${s.slug}/${i+1}/`;if(pool.length<10&&!historicTopics.has(route))continue;staticPage(route,`${t} MCQ Practice — ${s.name} | MedSpore`,`Explore ${pool.length} ${s.name} revision questions about ${t}.`, `${renderTopicReview(s,t)}<p>${pool.length} practice questions, including ${pool.filter(q=>q.questionType==='image').length} image questions.</p><h2>Study outline</h2><ul>${(s.chapters[t]||[]).map(c=>`<li>${esc(c)}</li>`).join('')}</ul><h2>Practice examples</h2><p>Start a topic practice session to see questions and explanations. After each answer, return to the study outline and note one concept to revisit.</p><p><a href="/qbank/?subject=${encodeURIComponent(s.id)}&amp;topic=${encodeURIComponent(t)}">Practice this topic</a> · <a href="/subjects/${s.slug}/">All ${esc(s.name)} topics</a></p>`);}}
for(const [exam,count,duration,sections,correct,wrong] of [['NEET PG',180,210,5,4,-1],['INI-CET',200,180,4,1,'−1/3']]){const slug=exam.toLowerCase().replaceAll(' ','-');staticPage(`/mock-tests/${slug}/`,`${exam} Mock Tests | MedSpore`,`Practice ten fixed ${exam} mock tests with explanations and score review.`,`<p>Ten fixed full-length practice tests, each with ${count} questions, ${duration} minutes and ${sections} timed sections. Scoring: +${correct} correct, ${wrong} incorrect, zero skipped.</p><p>These are original educational simulations, not official past papers. ${exam==='INI-CET'?'Single-best-answer items only; multiple-correct questions are not simulated.':''}</p><p><a href="/tests/">Open Test Series</a></p>`)}
if(projection&&!imageCount){
 page('/image-based-mcqs/',{title:'Image-based Medical MCQs | MedSpore',description:'Availability of visual practice on MedSpore.',
  robots:'noindex,follow',preview:'<h1>Image-based Medical MCQs</h1><p>Image-based questions are currently unavailable. <a href="/study-library/">Browse the study library</a>.</p>'});
 const file='image-based-mcqs/index.html';
 write(file,readOutput(file).replace('<script type="module" src="/js/main.js"></script>',''));
}else{
staticPage('/image-based-mcqs/','Image-based Medical MCQs | MedSpore',`${imageCount.toLocaleString('en-US')} medical image questions with local assets and credits.`,`<p>Choose image-only practice across ${subjects.filter(subject=>subject.imageCount).length} medical subjects. Images are hosted locally with attribution records.</p><ul>${subjects.filter(s=>s.imageCount).map(s=>`<li><a href="/subjects/${s.slug}/">${esc(s.name)}</a> — ${s.imageCount} image MCQs</li>`).join('')}</ul><a href="/qbank/?type=image">Start Image-only Custom Practice</a>`);
}
staticPage('/daily-mcq/','Daily Medical MCQs | MedSpore','Ten fixed daily medical revision questions.', '<p>Ten questions each day on Indian Standard Time, with mixed difficulty and visual practice. Answers and explanations are revealed after answering.</p><a href="/daily/">Start Daily Dose</a>');
staticPage('/medical-disclaimer/','Medical Disclaimer | MedSpore','Educational study material and limitations.', '<p>MedSpore is for medical examination education, not individual diagnosis or treatment. Question banks underwent AI-assisted editorial review; independent clinician validation is not represented. Use current clinical guidance for patient care. Report suspected errors through the contact page.</p>');
staticPage('/editorial-policy/','Editorial & Correction Policy | MedSpore','How MedSpore classifies educational content, handles corrections and reviews public materials.', `<h2>What the bank contains</h2><p>The question bank contains educational practice items, including material carried forward from the earlier study site. It is not a verified past-paper archive. Automated validation checks record structure, IDs, mappings and attribution. Editorial status describes the work recorded for an item. A separate documented clinical review is required to establish independent review.</p>
<h2>Reporting a correction</h2><p>After revealing an answer, copy the permanent question ID, then <a href="mailto:injoy3707@gmail.com?subject=MedSpore%20correction">email MedSpore</a>. Include the question ID or article URL, the issue and a relevant reference when possible. Please leave patient information out of your report.</p>
<h2>Publication review</h2><p>The public worked-question library requires documented medical, image-rights and privacy review before new questions are published. Images and illustrations are separately credited. <a href="/image-credits/">Read about image credits</a> or see the <a href="/medical-disclaimer/">medical disclaimer</a>.</p>`);
staticPage('/image-credits/','Image Credits & Copyright | MedSpore','Attribution and copyright information for local educational images.', '<p>Image credits are available on individual questions, with source, author and license where recorded. Locally hosted copies preserve access if original URLs change. A copyright or privacy concern can be reported with image or question ID through <a href="/contact/">Contact</a>.</p><p><a href="/data/image-credits.json">Machine-readable question-image attribution registry</a></p>');
const solvedRoutes=await (privateMode?buildPrivateSolved:buildSolved)({
  reviews:eligibility.accepted,subjects,
  loadBank:async id=>(await import(`../data/subjects/${id}.js`)).default,
  exists:src=>fs.existsSync(path.join(root,src)),
  mediaDigest:src=>createHash('sha256').update(fs.readFileSync(path.join(root,src))).digest('hex'),
  dimensions,
  allowHistoricalRelease:Boolean(projection),
  recordAnchor:privateMode?(id,route)=>{anchors[id]=route+'#q-'+id}:undefined,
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
  <nav aria-label="Revision resources"><h2>Revision resources</h2><ul>
    <li><a href="/notes/">Medical notes</a> and <a href="/flashcards/">flashcards and mnemonics</a></li>
    <li><a href="/daily-mcq/">Daily MCQs</a></li>
    <li><a href="/mock-tests/neet-pg/">NEET PG mocks</a> and <a href="/mock-tests/ini-cet/">INI-CET mocks</a></li>
    <li><a href="/pyq/">Previous-year question availability</a></li>
    <li><a href="/help/">Help and installation guidance</a></li>
  </ul></nav>
  <div class="v27-study-directory">${subjects.map(subject=>`<section id="${esc(subject.slug)}"><h2><a href="/subjects/${esc(subject.slug)}/">${esc(subject.name)}</a></h2>
${reviewedSubjects.has('/solved-mcqs/'+subject.slug+'/')?`<p><a href="/solved-mcqs/${esc(subject.slug)}/">${privateMode?'Private solved':projection?'Solved':'Reviewed solved'} MCQs</a></p>`:''}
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
    const link=`<p><a href="/study-library/#${esc(subject.slug)}">Study directory</a>${solvedRoutes.includes(solved)?` · <a href="${solved}">Read ${privateMode?'private solved':projection?'solved':'reviewed solved'} MCQs for this topic</a>`:''}</p>`;
    write(file,readOutput(file).replace('</article><footer',()=>link+'</article><footer'));
  }
}

buildLegal(outputRoot);
const urls=[...STATIC,...extra,...subjects.map(s=>`/subjects/${s.slug}/`),...indexableArticles.map(a=>`/articles/${a.slug}/`),'/about/','/contact/','/privacy-policy/','/terms/'];
if(privateMode){
  const legal=['about','contact','privacy-policy','terms'];
  for(const slug of legal){
    intendedPages.add('/'+slug+'/');
    for(const file of [slug+'.html',slug+'/index.html']){
      write(file,readOutput(file).replace('<head>','<head><meta name="robots" content="noindex,nofollow">'));
    }
  }
  const readingRoutes=[...new Set([...urls,...meta.map(a=>`/articles/${a.slug}/`)])].sort();
  const manifest={mode:'private-technical',canonicalOrigin:base,indexableRoutes:0,
    routes:readingRoutes,generatedHtmlRoutes:[...intendedPages].sort(),solvedRoutes,anchors};
  fs.writeFileSync(path.join(dest,'private-routes.json'),JSON.stringify(manifest,null,2)+'\n');
  write('_headers','/*\n  X-Robots-Tag: noindex, nofollow\n  Cache-Control: private, no-store\n');
  write('robots.txt','User-agent: *\nUser-agent: Googlebot\nUser-agent: Mediapartners-Google\nUser-agent: AdsBot-Google\nUser-agent: AdsBot-Google-Mobile\nDisallow: /\n');
  console.log(`Built ${Object.keys(anchors).length} private questions, ${solvedRoutes.length} solved routes and ${meta.length} articles`);
}else{
  for(const [file,contents] of sitemapFiles(urls,{split:splitSitemap,lastModified}))write(file,contents);
  console.log(`Built ${urls.length} indexable URLs, ${subjects.length} subjects and ${meta.length} articles`);
}

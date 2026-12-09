import {articleRoster,clinicalPearl} from '../data/articles.js';
import {allQuestions,findQuestion,subjects,dailyQuestions,dailySetStart,dailyQuestionIds,questionsByIds,mixedOrder} from '../data/bank.js';import {esc,pct,hash,shuffle,dateOffset,today,beginAnswerClock,takeAnswerSeconds} from '../core/helpers.js';import {getState,update,markAnswer,flush} from '../core/storage.js';import {icon} from '../core/icons.js';import {pageHeader,toast,openModal,closeOverlay,emptyState} from '../components/layout.js';import {navigate} from '../core/router.js';import {sound} from '../services/sounds.js';import {mediaView} from './media.js';import {shareMCQStory} from '../services/sharing.js';
let practice=null;const alphabet=['A','B','C','D'];
export function activePractice(){return practice}
function fromEvent(q,mode,date){const x=getState().answers.filter(a=>a.id===q.id&&a.mode===mode&&(mode!=='daily'||a.sessionDate===date));return x.at(-1)}
function saveProgress(){
  if(!practice||practice.mode==='shared')return;
  if(practice.mode==='daily'){
    update(s=>{s.dailyPositions={...s.dailyPositions,[practice.date]:practice.index}});
    flush();
    return;
  }
  update(s=>{s.activePractice={ids:practice.questions.map(q=>q.id),mode:practice.mode,key:practice.key,date:practice.date,index:practice.index,choices:practice.choices,title:practice.title,started:practice.started}});flush()}
export function startPractice(questions,mode='practice',opts={}){if(!questions.length){toast('No matching questions found. Try adjusting your filters.','error');return false}
const key=opts.key||`${mode}:${questions[0]?.subjectId||''}:${opts.title||''}`;const prior=getState().activePractice;
let matching=prior?.key===key&&prior.mode===mode&&prior.ids?.length===questions.length; if(matching){const by=new Map(questions.map(q=>[q.id,q]));matching=prior.ids.every(id=>by.has(id));if(matching)questions=prior.ids.map(id=>by.get(id))}
practice={questions:[...questions],mode,key,date:opts.date||today(),index:matching?Math.min(prior.index,questions.length):0,choices:matching?prior.choices||{}:{},started:Date.now(),title:opts.title||(mode==='daily'?'Daily Dose':mode==='mistakes'?'Mistake Revision':'Clinical Practice')};
if(!['daily','shared'].includes(mode))saveProgress();if(opts.navigate!==false)navigate('/practice/');return true}
const dailyDates=()=>[0,-1,-2,-3,-4,-5].map(dateOffset);
export function openDaily(date=today()){
  navigate(date===today()?'/daily/':`/daily/?date=${encodeURIComponent(date)}`);
}
export async function renderDaily(){
  const date=new URLSearchParams(location.search).get('date')||today();
  const dates=dailyDates(),valid=dates.includes(date)?date:today();
  const first=await dailySetStart();
  const releasedIds=await Promise.all(dates.map(day=>day<first?[]:dailyQuestionIds(day)));
  const heading=pageHeader('','Daily Dose','Ten questions each day · India Standard Time');
  const tabs=`<div class="v24-daily-dates" role="group" aria-label="Daily Dose date">${dates.map((day,i)=>{
    const done=new Set(getState().answers.filter(a=>a.mode==='daily'&&a.sessionDate===day&&releasedIds[i].includes(a.id)).map(a=>a.id)).size;
    return `<button class="tag ${day===valid?'active':''}" aria-pressed="${day===valid}" data-action="daily-date" data-date="${day}">
      <span>${i===0?'Today':new Date(day+'T00:00:00Z').toLocaleDateString('en-IN',{day:'numeric',month:'short',timeZone:'UTC'})}</span>
      <small>${day<first?'No set':`${done}/10`}</small>
    </button>`;
  }).join('')}</div>`;
  if(valid<first)return heading+tabs+emptyState('Daily set unavailable','This date is before the first MedSpore Daily Dose set.');
  if(!practice||practice.mode!=='daily'||practice.date!==valid){
    const questions=await dailyQuestions(valid);
    if(startPractice(questions,'daily',{date:valid,navigate:false,title:valid===today()?'Today’s Daily Dose':`Daily Dose · ${valid}`}))
      practice.index=Math.max(0,Math.min(questions.length,getState().dailyPositions?.[valid]||0));
  }
  const pearl=clinicalPearl(await articleRoster(),valid);
  const pearlLink=pearl?`<section class="v24-feature v24-daily-pearl">
    <h2>${icon('stethoscope')} Daily Clinical Pearl</h2>
    <a href="/articles/${encodeURIComponent(pearl.slug)}/" data-go="/articles/${encodeURIComponent(pearl.slug)}/">${esc(pearl.title)}</a>
  </section>`:'';
  return heading+tabs+renderPracticeBody()+pearlLink;
}
export async function renderPractice(){if(['daily','shared'].includes(practice?.mode))practice=null;if(!practice){const saved=getState().activePractice;if(saved?.ids?.length){const qs=await questionsByIds(saved.ids);if(qs.length===saved.ids.length)practice={questions:qs,mode:saved.mode,key:saved.key,index:saved.index,choices:saved.choices||{},date:saved.date,started:Date.now(),title:saved.title}}}if(!practice)return `<div class="empty"><h3>Ready for your next practice?</h3><p class="muted">Choose a subject, resume a saved topic, or build a custom test.</p><div class="flex-wrap"><button class="btn primary" data-go="/qbank/">Explore QBank</button><button class="btn secondary" data-go="/">Home</button></div></div>`;return `${pageHeader('Active learning',practice.title,'Pick an answer, then review the key point and the rationale.')}${renderPracticeBody(false)}`}
export async function renderSharedQuestion(id){const q=await findQuestion(id);if(!q)return emptyState('Question not found','This sample may have been replaced or its ID changed.','<button class="btn primary" data-go="/qbank/">Explore QBank</button>');if(!practice||practice.mode!=='shared'||practice.questions[0]?.id!==q.id)startPractice([q],'shared',{navigate:false,title:'Shared Clinical MCQ'});return `${pageHeader('Shared question','Learn together','Read the question, save it and share a direct MedSpore link.')}${renderPracticeBody(false)}`}
function currentChoice(q){const stored=practice.choices[q.id];if(stored!==undefined)return stored;const prior=practice.mode==='daily'?fromEvent(q,'daily',practice.date):null;return prior?.choice}
export function questionCard(q,{selected=null,revealed=false,exam=false,review=false,hideMetadata=false,showNotes=true,actions=''}={}){
  const saved=getState().savedQuestions.includes(q.id), correct=selected===q.correctIndex;
  const options=q.options.map((option,i)=>{
    const cls=revealed?(i===q.correctIndex?'correct':i===selected?'incorrect':''):i===selected?'selected':'';
    const action=exam?'exam-answer':'practice-answer';
    return `<button class="choice ${cls}" ${review?'':`data-action="${action}" data-choice="${i}"`}
      ${revealed||review?'disabled':`aria-pressed="${selected===i}"`}>
      <span class="letter">${alphabet[i]}</span><span>${esc(option)}</span>
      ${revealed&&i===q.correctIndex?`${icon('check')}<span class="sr-only">Correct answer</span>`:revealed&&i===selected&&!correct?`${icon('x')}<span class="sr-only">Your answer was incorrect</span>`:''}
    </button>`;
  }).join('');
  const toolbar=`<div class="quiz-toolbar">
    <button class="btn small secondary" data-action="save-question" data-id="${esc(q.id)}">${icon('bookmark')} ${saved?'Saved':'Save MCQ'}</button>
    <button class="btn small secondary" data-action="share-choices" data-media="${Boolean(q.media)}" data-id="${esc(q.id)}">${icon('share')} Share</button>
    <button class="btn small secondary" data-action="note-question" data-id="${esc(q.id)}">${icon('edit')} My Notes</button>
    <button class="btn small secondary" data-action="related-question" data-id="${esc(q.id)}">Related practice</button>
  </div>`;
  return `<article class="card question-card">
    ${!exam&&(!hideMetadata||revealed)?`<div class="v24-question-meta" aria-label="Question details"><strong>${esc(q.subject)}</strong><span>${esc(q.topic)}</span><span>${esc(q.level)}</span><span>ID ${esc(q.questionId||q.id)}</span></div>`:''}
    <div class="ms-question-stem"><h2 class="question-text" tabindex="-1">${esc(q.prompt)}</h2>
      ${mediaView(q.media,{conceal:!revealed})}</div>
    <div class="options">${options}</div>
    ${revealed?`<p class="sr-only v24-feedback" role="status">${correct?'Correct.':selected===null?'Unanswered.':'Incorrect.'} Correct answer: ${alphabet[q.correctIndex]}.</p>`:''}
    ${actions}
    ${revealed?toolbar+explanation(q):''}
    ${showNotes&&revealed&&getState().questionNotes[q.id]?`<div class="notice-box"><strong>Your note</strong><p>${esc(getState().questionNotes[q.id])}</p></div>`:''}
  </article>`;
}
export function explanation(q){
  const rationale=q.explanation||{};
  const wrong=q.options.map((_,i)=>i).filter(i=>i!==q.correctIndex);
  return `<section class="explanation v24-explanations">
    <section class="v25-accent v25-teal"><h3>${icon('zap')} Quick Explanation</h3><p>${esc(rationale.quick||'')}</p></section>
    <section class="v25-accent v25-blue"><h3>${icon('book')} Detailed Explanation</h3>${rationale.details?.length?`<ul>${rationale.details.map(line=>`<li>${esc(line)}</li>`).join('')}</ul>`:''}
      ${mediaView(rationale.media,{explanation:true})}${(rationale.visuals||[]).map(v=>mediaView(v,{explanation:true})).join('')}
    </section>
    <section class="v25-accent v25-violet"><h3>${icon('info')} Why Other Options Are Incorrect</h3>
      ${wrong.map((i,index)=>`<div class="v24-rationale"><strong>Option ${alphabet[i]}</strong><p>${esc(rationale.ruleOut?.[index]||'')}</p></div>`).join('')}
    </section>
  </section>`;
}
export function navigatorButtons(questions,current,action,statusFor){
  return `<div class="v24-navigator" aria-label="Questions">${questions.map((question,i)=>{
    const {answered=false,flagged=false,locked=false,outcome=null}=statusFor(question,i);
    const label=[`Question ${i+1}`,i===current?'current':'',outcome||(answered?'answered':'unanswered'),flagged?'marked for review':'',locked?'locked in another section':''].filter(Boolean).join(', ');
    return `<button class="v24-nav-cell ${i===current?'is-current':''} ${outcome?'is-'+outcome:answered?'is-answered':''}" aria-label="${label}" ${i===current?'aria-current="step"':''}
      ${locked?'disabled':''} data-action="${action}" data-index="${i}"><span>${i+1}</span><small aria-hidden="true">${locked?'–':`${outcome==='incorrect'?'×':answered?'✓':'·'}${flagged?' ⚑':''}`}</small></button>`;
  }).join('')}</div>`;
}
function renderPracticeBody(daily=false){const p=practice;if(!p||!p.questions.length)return emptyState('No questions','Try another practice set.');if(p.index>=p.questions.length){if(p.mode!=='daily'&&getState().activePractice?.key===p.key)update(s=>{s.activePractice=null});const selected=p.questions.map(q=>currentChoice(q));const done=selected.filter(x=>x!==undefined).length;const correct=p.questions.filter((q,i)=>selected[i]===q.correctIndex).length;const rate=pct(correct,Math.max(done,1));return `<div class="card celebrate text-center" style="padding:32px"><div class="badge-medal">${icon('trophy')}</div><h2>${rate>=80?'Excellent work!':rate>=50?'Nice progress!':'Every question builds your skills.'}</h2><p class="muted">You've completed ${done} questions · ${correct} correct · ${rate}% accuracy</p><div class="flex-wrap" style="justify-content:center;margin-top:15px"><button class="btn primary" data-go="/">Back to Home</button><button class="btn secondary" data-go="/qbank/">More practice</button>${p.mode==='daily'?`<button class="btn secondary" data-action="daily-date" data-date="${dateOffset(-1)}">Yesterday’s Dose</button><button class="btn secondary" data-action="practice-jump" data-index="0">Review this set</button>`:''}</div></div>`}
  const q=p.questions[p.index], selected=currentChoice(q), revealed=selected!==undefined;
  if(!revealed&&p.mode!=='daily')beginAnswerClock(`practice:${p.key}:${q.id}`);
  const actions=`<div class="question-actions v24-question-actions">
    <button class="btn secondary" ${p.index===0?'disabled':''} data-action="practice-prev">${icon('back')} Previous</button>
    <button class="btn primary" data-action="practice-next">${p.index===p.questions.length-1?'Finish session':'Next question'} ${icon('arrow')}</button>
  </div>`;
  return `<div class="v24-session">
    <div class="v24-session-head"><div><strong>Question ${p.index+1} of ${p.questions.length}</strong></div>
      <button class="icon-btn v26-session-settings" data-global="quick-settings" aria-label="Practice settings">${icon('settings')}</button><button class="btn secondary" data-action="practice-navigator">${icon('grid')} Navigator</button>
    </div>${questionCard(q,{selected:selected??null,revealed,hideMetadata:p.mode==='daily',actions})}</div>`;
}
function redraw(focus=false){
  const el=document.getElementById('view');
  if(!el||!practice)return;
  const top=el.querySelector('.page-head')?.outerHTML||'';
  const dates=el.querySelector('.v24-daily-dates')?.outerHTML||'';
  const pearl=el.querySelector('.v24-daily-pearl')?.outerHTML||'';
  el.innerHTML=top+dates+renderPracticeBody()+pearl;
  if(focus){
    const stem=el.querySelector('.question-text');
    stem?.focus({preventScroll:true});
    el.querySelector('.v24-session')?.scrollIntoView({block:'start'});
  }
}
export async function practiceAction(action,el){
  if(action==='daily-date'||action==='daily-today'){openDaily(el.dataset.date);return true}
  if(!practice?.questions.length)return false;
  const q=practice.questions[practice.index];
  if(action==='practice-navigator'){
    openModal('Question Navigator',`<p class="muted">✓ Correct · × Incorrect · · Unanswered</p>${navigatorButtons(practice.questions,practice.index,'practice-jump',question=>{const choice=currentChoice(question);return {answered:choice!==undefined,outcome:choice===undefined?null:choice===question.correctIndex?'correct':'incorrect'}})}`);
    return true;
  }
  if(action==='practice-answer'){
    if(!q||currentChoice(q)!==undefined)return true;
    const choice=Number(el.dataset.choice);
    if(!Number.isInteger(choice)||choice<0||choice>3)return true;
    practice.choices[q.id]=choice;
    markAnswer(q,choice,practice.mode==='daily'?0:takeAnswerSeconds(),practice.mode,practice.date);
    practice.started=Date.now();
    sound(choice===q.correctIndex?'correct':'wrong');
    saveProgress();
    redraw();
    document.querySelector('.question-text')?.focus({preventScroll:true});
    return true;
  }
  if(['practice-next','practice-prev','practice-jump'].includes(action)){
    const next=action==='practice-next'?practice.index+1:action==='practice-prev'?practice.index-1:Number(el.dataset.index);
    if(!Number.isInteger(next)||next<0||next>practice.questions.length)return true;
    practice.index=next;
    practice.started=Date.now();
    if(next===practice.questions.length)sound('finish');
    if(action==='practice-jump')closeOverlay();
    saveProgress();
    redraw(true);
    return true;
  }
  return false;
}
export async function shareQuestionStory(id){const q=await findQuestion(id);if(q)await shareMCQStory(q)}
export async function shareQuestion(id){const q=await findQuestion(id);if(!q){toast('Question not found.','error');return}
if(q.media){toast('Public sharing is on hold for this image question pending rights review.');return}
const url=`https://medspore.pages.dev/question/?id=${encodeURIComponent(q.questionId||q.id)}`,short=q.prompt;
const text=`${short}\n${q.options.map((item,i)=>`${alphabet[i]}. ${item}`).join('\n')}\nPractise on MedSpore.`;
if(navigator.share){
  try{await navigator.share({title:'MedSpore · Clinical MCQ',text,url});return}
  catch(error){if(error.name==='AbortError')return}
}
try{
  await navigator.clipboard.writeText(`${text}\n${url}`);
  toast('Share preview and question link copied.','success');
}catch{
  openModal('Copy question link',`<label>Question link<input class="input" readonly value="${esc(url)}"></label>`);
  const field=document.querySelector('#overlay-root input');
  field?.focus();
  field?.select();
}}
export function openQuestionNote(id){openModal('My question notes',`<p class="muted tiny">Your personal note stays on this device; signed-in state may sync when Firestore rules permit.</p><textarea class="textarea" id="question-note-text" rows="6" maxlength="5000">${esc(getState().questionNotes[id]||'')}</textarea>`,`<button class="btn primary" data-action="save-note" data-id="${esc(id)}">Save Note</button>`)}
export function saveQuestionNote(id){const text=document.getElementById('question-note-text')?.value?.slice(0,5000)||'';update(s=>{if(text.trim())s.questionNotes[id]=text;else delete s.questionNotes[id]});toast('Note saved.','success')}

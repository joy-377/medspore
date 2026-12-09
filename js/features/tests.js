import {examClock,scoreReviews} from '../core/exam-rules.js';
import {allQuestions,subjectQuestions,subjects,totalQuestions,fixedMock,findQuestion,questionsByIds,sampleMixed} from '../data/bank.js';
import {EXAMS,getTestPreset,practiceMinutes} from '/data/config/exams.js';
import {getState,update,recordTest,flush} from '../core/storage.js';
import {hash,shuffle,esc,fmtTime,pct,clamp,beginAnswerClock,takeAnswerSeconds} from '../core/helpers.js';
import {pageHeader,openModal,closeOverlay,toast,emptyState} from '../components/layout.js';
import {icon} from '../core/icons.js';
import {navigate,previousStudyRoute} from '../core/router.js';
import {questionCard,navigatorButtons} from './practice.js';
import {sound} from '../services/sounds.js';
let finishingId=null,timerHandle=null,reviewFilter='all',reviewIndex=0,section='standard',opened='';
export function stopTimer(){if(timerHandle)clearInterval(timerHandle);timerHandle=null}
const getActive=()=>getState().activeTest;
const examLabel=e=>({neetpg:'NEET PG legacy practice',inicet:'INI-CET legacy SBA practice',usmle:'USMLE-style practice',custom:'Custom marking'})[e]||'NEET PG legacy practice';
const examMode=(e,marking)=>marking||(e==='usmle'?{correct:1,wrong:0}:EXAMS[e]||EXAMS.neetpg);
function preset(exam,kind){return getTestPreset(exam,kind)}
function setRow({exam='neetpg',kind='full',set=1,subject=null}){
  const plan=subject?{count:20,minutes:practiceMinutes(exam,20),sections:1}:preset(exam,kind);
  const key=`${exam}|${kind}|${subject||''}|${set}`;
  const state=getState(),active=state.activeTest?.fixedKey===key,complete=state.results.some(r=>r.fixedKey===key);
  return `<button class="choice ms-test-set" data-action="${active?'resume-fixed':'test-set'}" data-exam="${exam}" data-kind="${kind}" data-set="${set}" ${subject?`data-subject="${subject}"`:''}>
    <span class="ms-test-set-number">${set}</span>
    <span><strong>Mock ${set}</strong><small>${plan.count} MCQs · ${plan.minutes} min${active?' · Resume':complete?' · Completed':''}</small></span>${icon('chevron')}
  </button>`;
}
function choice(label,key,description,iconName,subject){
  return `<button class="ms-test-choice ${opened===key?'is-open':''}" data-action="test-open" data-key="${key}" aria-expanded="${opened===key}">
    <span class="ms-test-choice-icon">${subject?`<img src="/assets/ui-art/${subject.slug}.svg" width="36" height="36" alt="" loading="lazy">`:icon(iconName)}</span><span><strong>${label}</strong><small>${description}</small><span class="v26-test-cta">${opened===key?'Hide sets':'Choose a set'}</span></span>${icon('chevron')}
  </button>`;
}
export async function renderTests(){
  stopTimer();
  const state=getState(),sections=[['standard','Standard Mock Tests','target','blue'],['subject','Subject-wise Tests','book','teal'],['pyq','Previous Year Questions','calendar','violet']];
  const tests=Array.from({length:10},(_,i)=>i+1);
  let panel='';
  if(section==='standard'){
    panel=['full','half','mini'].flatMap(kind=>['neetpg','inicet'].map(exam=>{
      const key=`${kind}-${exam}`,plan=preset(exam,kind);
      const label=`${exam==='inicet'?'INI-CET':'NEET PG'} ${({full:'Full Grand Mock',half:'Half Mock',mini:'Mini Mock'})[kind]}`;
      return `<div class="ms-test-item v26-test-${kind} ${exam} ${opened===key?'v27-expanded':''}">${choice(label,key,`${plan.count} MCQs · ${plan.minutes} min · 10 sets`,{full:'target',half:'layers',mini:'zap'}[kind])}
        ${opened===key?`<div class="ms-test-detail"><div class="ms-test-set-grid">${tests.map(set=>setRow({exam,kind,set})).join('')}</div></div>`:''}</div>`;
    })).join('');
  }else if(section==='subject'){
    const exam=state.settings.mockPattern==='inicet'||(!state.settings.mockPattern&&state.profile.exam==='inicet')?'inicet':'neetpg';
    panel=`<div class="flex-wrap" role="group" aria-label="Subject test format">
      ${['neetpg','inicet'].map(key=>`<button class="tag ${exam===key?'active':''}" aria-pressed="${exam===key}" data-action="mock-exam" data-exam="${key}">${key==='inicet'?'INI-CET':'NEET PG'}</button>`).join('')}</div>
      <div class="ms-subject-mocks">${subjects.map(subject=>`<div class="ms-test-item v24-subject-${subject.slug} ${opened===subject.id?'v27-expanded':''}">
        ${choice(esc(subject.name),subject.id,`20 MCQs · ${practiceMinutes(exam,20)} min practice · 10 sets`,'book',subject)}
        ${opened===subject.id?`<div class="ms-test-detail"><div class="ms-test-set-grid">${tests.map(set=>setRow({exam,kind:'subject',subject:subject.id,set})).join('')}</div></div>`:''}
      </div>`).join('')}</div>`;
  }else{
    panel='<div class="ms-soft-panel"><h3>Previous-year questions</h3><p>Verified previous-year questions are being curated. The original questions in Standard Mocks are practice material.</p></div>';
  }
  return `${pageHeader('','Exam Centre','Choose a fixed practice test. INI-CET practice uses single-best-answer questions.')}
    <section class="ms-test-landing">
    ${state.activeTest?`<div class="ms-resume-row">${icon('rotate')}<span><strong>${esc(state.activeTest.title)}</strong><small>${Object.keys(state.activeTest.answers).length}/${state.activeTest.count} answered</small></span><button class="btn primary small" data-go="/exam/">Resume</button></div>`:''}
    <div class="ms-test-tabs" role="group" aria-label="Test categories">${sections.map(([key,label,symbol,tone])=>`<button class="v25-accent v25-${tone} ${section===key?'active':''}" aria-pressed="${section===key}" data-action="test-section" data-section="${key}">${icon(symbol)}<span>${label}</span></button>`).join('')}</div>
    <div class="ms-test-content ${section==='standard'?'v26-mock-grid':''}">${panel}</div></section>`;
}
export async function prepareTest({exam='neetpg',kind='qbank',title='Custom Practice',questions=[],count,minutes,sections=1,seed=0,subject=null,fixedKey=null,marking=null}={}){
 let pool=Array.isArray(questions)?questions.map(q=>typeof q==='object'?q?.id:q).filter(Boolean):[];
 const total=count==null?pool.length:Number(count);
 if(!Number.isSafeInteger(total)||total<1){toast('Choose a valid question count before starting.','error');return false}
 if(fixedKey){const pack=await fixedMock(fixedKey);if(!pack||pack.ids.length!==total){toast('The fixed test or its expected question count is unavailable.','error');return false}pool=pack.ids}
 if(!pool.length&&kind==='qbank'){toast('Choose eligible questions in QBank before starting.','error');return false}
 if(!pool.length){const filtered=subject?await subjectQuestions(subject):await allQuestions();pool=sampleMixed(filtered,total,seed).map(q=>q.id)}
 if(pool.length<total){toast(`Not enough unique MCQs (${pool.length}/${total}). Adjust selection.`,'error');return false}
 const distinct=[...new Set(pool)].slice(0,total);if(distinct.length!==total){toast('Duplicate questions in selection.','error');return false}
 const time=Math.max(1,Math.round(Number(minutes)||total*1.1));const sectionCount=Math.max(1,Number(sections)||1);
 update(s=>s.preparedTest={exam,kind,title,questions:distinct,count:distinct.length,minutes:time,sections:sectionCount,createdAt:Date.now(),fixedKey,...(marking?{marking}:{})});navigate('/instructions/');return true;
}
export async function launchTest(exam='neetpg',kind='mini',custom=null){const p=custom?{count:Number(custom.count),minutes:Number(custom.minutes),sections:1}:preset(exam,kind);return prepareTest({exam,kind,title:custom?'Custom Mock Test':`${examLabel(exam)} ${kind} mock`,count:p.count,minutes:p.minutes,sections:p.sections,seed:Date.now()})}
export function renderInstructions(){const p=getState().preparedTest;if(!p)return emptyState('No test prepared','Select your subjects or choose a mock test before starting.','<button class="btn primary" data-go="/qbank/">Explore QBank</button>');const e=examMode(p.exam,p.marking);return `${pageHeader('Ready when you are','General Instructions','Review your session settings before starting.')}<section class="card ms-instructions"><div class="ms-instruction-heading"><span class="eyebrow">${esc(p.title)}</span><h2>Your exam setup</h2></div><div class="ms-instruction-stats"><div><strong>${p.count}</strong><span>Questions</span></div><div><strong>${p.minutes} min</strong><span>Duration</span></div><div><strong>${esc(examLabel(p.exam))}</strong><span>Marking</span></div></div><div class="ms-instruction-list"><h3>Before you begin</h3><p>• Choose the best-supported answer. Your selection is saved without revealing the correct option.</p><p>• Use Previous, Next and the question palette to navigate. Mark questions for review or save them to your library.</p><p>• Resume an unfinished attempt on the same device. Fixed mocks use a continuous exam clock; custom practice pauses on leaving the exam page.</p><p>• Submit early if needed. A confirmation screen shows how many questions are answered.</p><p>• Scoring: +${e.correct} correct, ${e.wrong} incorrect, 0 skipped. ${p.sections>1?`${p.sections} timed sections lock when completed.`:'This is a single-section practice session.'}</p><p>• This educational simulation is not an official exam paper. INI-CET may contain multiple-correct questions, whereas this question bank currently uses single-best-answer items.</p></div><label class="q-check ms-agreement"><input id="agree-test" type="checkbox"> I have read and understood the instructions.</label><div class="flex-wrap"><button class="btn primary" data-action="start-prepared">I Agree & Start Test</button><button class="btn secondary" data-go="${p.kind==='qbank'?'/qbank/':'/tests/'}">Back to selection</button></div></section>`}
function beginPrepared(allowReplace=false){const p=getState().preparedTest;if(!p)return false;if(getActive()&&!allowReplace){openModal('You have an unfinished test',`<p>Starting a new test will replace <strong>${esc(getActive().title)}</strong>. You can resume the old session instead.</p>`,`<button class="btn primary" data-go="/exam/">Resume old test</button><button class="btn negative" data-action="replace-prepared">Replace and start</button>`);return true}const now=Date.now(),secs=p.sections>1&&p.count%p.sections===0?p.sections:1,secondsPerSection=Math.floor(p.minutes*60/secs);update(s=>{s.activeTest={...p,id:`TEST-${now}`,section:0,index:0,answers:{},flags:[],seconds:{},endsAt:now+secondsPerSection*1000,remaining:null,paused:false,autoPaused:false,started:now,elapsedPrior:0,sectionBeganAt:now,sectionSize:Math.ceil(p.count/secs),secondsPerSection,sections:secs,questionEnteredAt:now};s.preparedTest=null});sound('nav');navigate('/exam/');return true}
export function pauseTestForHome(){const t=getActive();if(!t||t.paused)return;stopTimer();if(t.fixedKey)return;update(s=>{const x=s.activeTest;x.remaining=Math.max(0,x.endsAt-Date.now());x.elapsedPrior=(x.elapsedPrior||0)+(Date.now()-(x.sectionBeganAt||Date.now()));x.paused=true;x.autoPaused=true});flush()}
function currentTest(){return getActive()}
function correctSection(t,i){return Math.floor(i/t.sectionSize)===t.section}
function timerText(t){return t.paused?'PAUSED':fmtTime(Math.ceil(Math.max(0,t.endsAt-Date.now())/1000))}
function paletteHtml(t){
  return `<p class="muted">✓ Answered · ⚑ Marked for review · – Locked in another section</p>
    ${navigatorButtons(t.questions,t.index,'exam-jump',(id,i)=>({
      answered:t.answers[id]!==undefined,flagged:t.flags.includes(id),locked:!correctSection(t,i)
    }))}`;
}
export async function renderExam(){const t=currentTest();if(!t)return emptyState('No active test','You can create a custom QBank test or choose a mock.','<button class="btn primary" data-go="/qbank/">Start Practice</button>');if(t.paused&&t.autoPaused){update(s=>{const x=s.activeTest;x.endsAt=Date.now()+(x.remaining||0);x.sectionBeganAt=Date.now();x.paused=false;x.autoPaused=false;x.questionEnteredAt=Date.now()})}
 const clock=examClock(currentTest(),Date.now());
 if(clock.state==='finished'){await finishTest();return '<p>Exam time expired. Preparing result…</p>'}
 if(clock.state==='advance')advanceSection(clock);
 const current=currentTest();
 if(current.fixedKey)await fixedMock(current.fixedKey);const q=await findQuestion(current.questions[current.index]);if(!q)return emptyState('Question unavailable','This saved session includes a question unavailable in this release. Earlier progress remains saved.');stopTimer();timerHandle=setInterval(tick,1000);const answered=Object.keys(current.answers).length;
  if(!current.paused)beginAnswerClock(`exam:${current.id}:${q.id}`);
  const actions=`<div class="question-actions v24-question-actions">
    <button class="btn secondary" data-action="exam-prev" ${current.index<=current.section*current.sectionSize?'disabled':''}>${icon('back')} Previous</button>
    <button class="btn secondary" data-action="exam-clear" ${current.answers[q.id]===undefined?'disabled':''}>Clear Response</button>
    <button class="btn secondary" data-action="exam-flag" aria-pressed="${current.flags.includes(q.id)}">${icon('flag')} ${current.flags.includes(q.id)?'Unflag':'Mark for Review'}</button>
    <button class="btn primary" data-action="exam-next" ${current.index===current.count-1||!correctSection(current,current.index+1)?'disabled':''}>Next ${icon('arrow')}</button>
  </div>`;
  return `<div class="v24-session">
    <div class="v24-session-head"><div><h1>${esc(current.title)}</h1>
      <p>Question ${current.index+1}/${current.count} · Section ${current.section+1}/${current.sections} · ${answered} answered</p></div>
      <div class="v24-exam-tools"><div class="timer" id="exam-timer" role="timer">${timerText(current)}</div>
      <button class="icon-btn v26-session-settings" data-global="quick-settings" aria-label="Practice settings">${icon('settings')}</button><button class="btn secondary" data-action="exam-navigator">${icon('grid')} Navigator</button></div>
    </div>
    ${questionCard(q,{exam:true,selected:current.answers[q.id]??null,actions})}
    <div class="v24-exam-tools"><button class="btn secondary" data-action="leave-exam">Save &amp; Exit</button>
      <button class="btn primary" data-action="ask-submit">Submit Test / Finish Early</button></div>
  </div>`;
}
function advanceSection({section,index,endsAt,sectionBeganAt}){
 update(state=>Object.assign(state.activeTest,{section,index,endsAt,sectionBeganAt}));
 flush();
}
let ticking=false;
async function tick(){
 const test=currentTest();
 if(!test||test.paused||ticking)return;
 const clock=examClock(test,Date.now()),timer=document.getElementById('exam-timer');
 if(timer){timer.textContent=timerText(test);timer.classList.toggle('urgent',test.endsAt-Date.now()<60000)}
 if(clock.state==='current')return;
 ticking=true;
 try{
   closeOverlay();
   if(clock.state==='advance'){advanceSection(clock);toast('Section completed. The previous section is locked.');await redraw()}
   else await finishTest();
 }catch(error){
   stopTimer();
   toast('The attempt was preserved. Reopen it to retry loading the result.','error');
 }finally{ticking=false}
}
async function redraw(){const el=document.getElementById('view');if(el)el.innerHTML=await renderExam()}
export async function testAction(action,el){if(action==='resume-fixed'){navigate('/exam/');return true}if(action==='test-section'){section=el.dataset.section;opened='';document.getElementById('view').innerHTML=await renderTests();return true}if(action==='test-open'){opened=opened===el.dataset.key?'':el.dataset.key;document.getElementById('view').innerHTML=await renderTests();return true}if(action==='mock-exam'){update(s=>s.settings.mockPattern=el.dataset.exam);document.getElementById('view').innerHTML=await renderTests();return true}if(action==='test-set'){const exam=el.dataset.exam,kind=el.dataset.kind,set=Number(el.dataset.set),sid=el.dataset.subject,presetInfo=sid?{count:20,minutes:practiceMinutes(exam,20),sections:1}:preset(exam,kind);await prepareTest({exam,kind:sid?'subject':kind,title:sid?`${subjects.find(s=>s.id===sid)?.name} — Mini Mock ${set}`:`${examLabel(exam)} ${kind.toUpperCase()} Mock ${set}`,count:presetInfo.count,minutes:presetInfo.minutes,sections:presetInfo.sections,seed:`${exam}|${kind}|${sid||''}|${set}`,fixedKey:`${exam}|${kind}|${sid||''}|${set}`,subject:sid||null});return true}if(action==='start-prepared'){if(!document.getElementById('agree-test')?.checked){toast('Please read and agree to the instructions first.','error');return true}beginPrepared();return true}if(action==='replace-prepared'){closeOverlay(false);beginPrepared(true);return true}if(action==='preset-test'){await launchTest(el.dataset.exam,el.dataset.kind);return true}if(action==='custom-test'){await launchTest(document.getElementById('custom-exam')?.value,'custom',{count:Number(document.getElementById('custom-count')?.value),minutes:Number(document.getElementById('custom-minutes')?.value)});return true}
 const t=currentTest();if(!t)return false;
 if(action.startsWith('exam-')&&examClock(t,Date.now()).state!=='current'){await tick();return true}
 if(action==='exam-navigator'){openModal('Question Navigator',paletteHtml(t));return true}
 if(action==='exam-clear'){update(s=>{const active=s.activeTest;delete active.answers[active.questions[active.index]];active.questionEnteredAt=Date.now()});flush();await redraw();return true}
 if(action==='exam-answer'){const q=t.questions[t.index],idx=Number(el.dataset.choice);if(!Number.isInteger(idx)||idx<0||idx>3)return true;update(s=>{const a=s.activeTest;const now=Date.now();a.seconds[q]=(a.seconds[q]||0)+takeAnswerSeconds();a.answers[q]=idx;a.questionEnteredAt=now});flush();sound('select');await redraw();return true}
 if(action==='exam-flag'){const id=t.questions[t.index];update(s=>{const a=s.activeTest;a.flags=a.flags.includes(id)?a.flags.filter(x=>x!==id):[...a.flags,id]});flush();sound('nav');await redraw();return true}
 if(['exam-next','exam-prev','exam-jump'].includes(action)){const idx=action==='exam-next'?t.index+1:action==='exam-prev'?t.index-1:Number(el.dataset.index);if(idx<0||idx>=t.questions.length||!correctSection(t,idx)){toast('Question is outside the active section.','error');return true}update(s=>{s.activeTest.index=idx;s.activeTest.questionEnteredAt=Date.now()});if(action==='exam-jump')closeOverlay();flush();sound('nav');await redraw();document.querySelector('.question-text')?.focus();return true}
 if(action==='exam-pause'){update(s=>{const x=s.activeTest;if(x.paused){x.endsAt=Date.now()+(x.remaining||0);x.sectionBeganAt=Date.now();x.paused=false}else{x.remaining=Math.max(0,x.endsAt-Date.now());x.paused=true;beginAnswerClock(null)}});await redraw();return true}
 if(action==='leave-exam'){
   closeOverlay(false);pauseTestForHome();flush();
   const fallback=t.kind==='qbank'?'/qbank/':'/tests/';
   const previous=previousStudyRoute();
   navigate(previous?.startsWith('/instructions/')?fallback:previous||'/');
   return true;
 }
 if(action==='ask-submit'){const answered=Object.keys(t.answers).length;openModal('Submit this test?',`<p><strong>${answered} of ${t.count}</strong> questions answered. ${t.count-answered} remain unanswered.</p><p>Once submitted, your answers are finalized and your result becomes available in Test History.</p>`,`<button class="btn primary" data-action="confirm-submit">Yes, Submit Test</button><button class="btn secondary" data-global="close-overlay">Continue Test</button>`);return true}
 if(action==='confirm-submit'){closeOverlay(false);const el=document.getElementById('view');if(el)el.innerHTML=`<div class="ms-result-loading" role="status"><span class="loader"></span><h2>Preparing your result…</h2><p>Your answer report is being calculated.</p></div>`;try{await finishTest()}catch(error){toast('The attempt was preserved. Reopen it to retry submission.','error');navigate('/')}return true}
 return false;
}
async function finishTest(){
 const test=currentTest();
 if(!test||finishingId===test.id)return;
 finishingId=test.id;
 stopTimer();
 try{
   if(test.fixedKey)await fixedMock(test.fixedKey);
   const questions=await questionsByIds(test.questions);
   const byId=new Map(questions.map(question=>[question.id,question]));
   if(test.questions.some(id=>!byId.has(id)))throw Error('The original test questions could not be loaded.');
   if(currentTest()?.id!==test.id)return;
   const reviews=test.questions.map(id=>{
     const question=byId.get(id),answer=test.answers[id]??null;
     return {id,subjectId:question.subjectId,topic:question.topic,answer,
       correct:answer!==null&&answer===question.correctIndex,flagged:test.flags.includes(id),seconds:test.seconds?.[id]||0};
   });
   const result={
     id:test.id,exam:test.exam,kind:test.kind,fixedKey:test.fixedKey||null,title:test.title,date:new Date().toISOString(),
     count:test.count,...scoreReviews(reviews,examMode(test.exam,test.marking)),flagged:reviews.filter(item=>item.flagged).length,
     minutes:test.minutes,elapsedSeconds:Math.max(0,Math.round((test.fixedKey?
       Math.min(test.minutes*60000,Date.now()-test.started):
       (test.elapsedPrior||0)+(test.paused?0:Date.now()-test.sectionBeganAt))/1000)),reviews
   };
   recordTest(result);flush();sound('finish');navigate(`/result/?id=${encodeURIComponent(result.id)}`);
 }finally{finishingId=null}
}
export function renderResult(id){const r=getState().results.find(x=>x.id===id)||getState().results[0];if(!r)return emptyState('No result found','Complete a test first.','<button class="btn primary" data-go="/tests/">Explore Tests</button>');const note=r.accuracy>=85?'Excellent work — keep refining your clinical judgement.':r.accuracy>=60?'Good progress. Review the missed concepts to improve further.':'Every attempt matters. Review the explanations and return stronger.';return `${pageHeader('Your learning report','Test Completed',`${r.title} · ${new Date(r.date).toLocaleDateString('en-IN')}`)}<section class="ms-result card"><div class="ms-result-hero"><div><span class="eyebrow">YOUR PERFORMANCE</span><h2>${esc(note)}</h2><p class="muted">${examLabel(r.exam)} pattern · ${fmtTime(r.elapsedSeconds)} time spent</p></div><div class="ms-result-score"><strong>${r.accuracy}%</strong><span>Accuracy</span></div></div><div class="ms-result-metrics"><div><strong>${r.correct}</strong><span>Correct</span></div><div><strong>${r.wrong}</strong><span>Incorrect</span></div><div><strong>${r.skipped}</strong><span>Skipped</span></div><div><strong>${r.score} / ${r.maxScore}</strong><span>Marks</span></div></div><section class="section"><h3>Subject-wise performance</h3><div class="stack">${subjects.map(s=>{const rows=r.reviews.filter(x=>x.subjectId===s.id);if(!rows.length)return '';const attempted=rows.filter(x=>x.answer!==null),correct=rows.filter(x=>x.correct).length;return `<div class="spaced"><span>${esc(s.name)}</span><strong>${correct}/${rows.length} correct · ${pct(correct,attempted.length)}% accuracy</strong></div>`}).join('')}</div></section><div class="ms-result-actions"><button class="btn primary" data-go="/review/?id=${encodeURIComponent(r.id)}">${icon('book')} Detailed Answer Review</button><button class="btn secondary" data-go="/history/">Test History</button><button class="btn secondary" data-go="/">Back to Home</button></div></section>`}
export async function renderReview(id){const r=getState().results.find(x=>x.id===id)||getState().results[0];if(!r)return emptyState('No review available','Start by completing a test.');if(r.fixedKey)await fixedMock(r.fixedKey);const entries=r.reviews.filter(x=>reviewFilter==='all'||(reviewFilter==='correct'&&x.correct)||(reviewFilter==='incorrect'&&x.answer!==null&&!x.correct)||(reviewFilter==='skipped'&&x.answer===null)||(reviewFilter==='flagged'&&x.flagged));reviewIndex=clamp(reviewIndex,0,Math.max(0,entries.length-1));const current=entries[reviewIndex],q=await findQuestion(current?.id);
const actions=`<div class="question-actions v24-question-actions">
  <button class="btn secondary" data-action="review-prev" ${reviewIndex===0?'disabled':''}>Previous</button>
  <span>${reviewIndex+1} / ${entries.length}</span>
  <button class="btn primary" data-action="review-next" ${reviewIndex>=entries.length-1?'disabled':''}>Next ${icon('arrow')}</button>
</div>`;
return `${pageHeader('Answer analysis','Detailed Test Review','Understand the takeaway, reasoning and every distractor.',`<button class="btn secondary" data-go="/result/?id=${encodeURIComponent(r.id)}">${icon('back')} Result</button>`)}<div class="flex-wrap" style="margin-bottom:16px">${['all','correct','incorrect','skipped','flagged'].map(f=>`<button class="tag ${reviewFilter===f?'active':''}" data-action="review-filter" data-filter="${f}">${f[0].toUpperCase()+f.slice(1)} (${r.reviews.filter(x=>f==='all'||(f==='correct'&&x.correct)||(f==='incorrect'&&x.answer!==null&&!x.correct)||(f==='skipped'&&x.answer===null)||(f==='flagged'&&x.flagged)).length})</button>`).join('')}</div>${!q?emptyState('No questions in this category','Choose another filter.'):`<div class="v24-session">
  <div class="v24-session-head"><strong>Question ${reviewIndex+1} of ${entries.length}</strong>
  <button class="btn secondary" data-action="review-navigator">${icon('grid')} Navigator</button></div>
  ${questionCard(q,{selected:current.answer,revealed:true,review:true,actions})}
</div>`}`}
export async function reviewAction(action,el){if(action==='review-navigator'){
    const id=new URLSearchParams(location.search).get('id');
    const r=getState().results.find(x=>x.id===id)||getState().results[0];
    const entries=r?.reviews.filter(x=>reviewFilter==='all'||(reviewFilter==='correct'&&x.correct)||(reviewFilter==='incorrect'&&x.answer!==null&&!x.correct)||(reviewFilter==='skipped'&&x.answer===null)||(reviewFilter==='flagged'&&x.flagged))||[];
    openModal('Question Navigator',navigatorButtons(entries,reviewIndex,'review-jump',entry=>({answered:entry.answer!==null,flagged:entry.flagged})));
    return true;
  }
  if(action==='review-filter'){reviewFilter=el.dataset.filter;reviewIndex=0}else if(action==='review-next')reviewIndex++;else if(action==='review-prev')reviewIndex--;else if(action==='review-jump'){reviewIndex=Number(el.dataset.index);closeOverlay()}else return false;const v=document.getElementById('view');if(v)v.innerHTML=await renderReview(new URLSearchParams(location.search).get('id'));return true}

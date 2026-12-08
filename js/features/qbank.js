import {subjects,catalogs,sampleMixed} from '../data/bank.js';
import {getState,update} from '../core/storage.js';
import {esc} from '../core/helpers.js';
import {pageHeader,toast} from '../components/layout.js';
import {prepareTest} from './tests.js';

const KEY='medspore-qbank-v4';
const MAX_QUESTIONS=200;
const presets=['10','20','25','50','100','150','200','all','manual'];
let form={selected:[],expanded:[],level:'all',type:'all',revision:'all',priority:'all',count:'20',manualCount:'20',exam:'neetpg',search:''};
try{form={...form,...JSON.parse(sessionStorage.getItem(KEY)||'{}')}}catch{}
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(form))}catch{}};
const token=(subject,topic,chapter)=>JSON.stringify([subject,topic,chapter]);
const leaves=(subject,topic)=>[...(subject.chapters[topic]||[]).map(chapter=>token(subject.id,topic,chapter)),token(subject.id,topic,'@rest')];
const subjectKeys=subject=>subject.topics.flatMap(topic=>leaves(subject,topic));
const all=subjects.flatMap(subjectKeys);
function toggle(keys,on){
  const selected=new Set(form.selected);
  for(const key of keys)on?selected.add(key):selected.delete(key);
  form.selected=[...selected];
}
const opts=(items,value)=>items.map(([key,label])=>`<option value="${esc(key)}" ${key===value?'selected':''}>${esc(label)}</option>`).join('');

let priorQuery=null;
function sync(){
  if(priorQuery===location.search)return;
  priorQuery=location.search;
  const query=new URLSearchParams(location.search),subject=subjects.find(s=>s.id===query.get('subject'));
  const revision=query.get('revision'),type=query.get('type');
  if(['all','new','saved','wrong'].includes(revision))form.revision=revision;
  if(['all','text','image'].includes(type)){
    form.type=type;
    if(!subject&&!form.selected.length)form.selected=all;
  }
  if(subject){
    const topic=query.get('topic');
    form.selected=subject.topics.includes(topic)?leaves(subject,topic):subjectKeys(subject);
    form.expanded=[subject.id,...(topic?[token(subject.id,topic,'')]:[])];
  }else if(revision&&!form.selected.length)form.selected=all;
  save();
}
function box(label,keys,action,data,selected,detail=''){
  const count=keys.filter(key=>selected.has(key)).length;
  return `<label class="q-check"><input type="checkbox" data-action="${action}" ${data}
    ${count===keys.length?'checked':count?'data-partial="true" aria-checked="mixed"':''}>
    <span>${esc(label)}${detail?`<small>${esc(detail)}</small>`:''}</span></label>`;
}
function tree(subject,selected){
  const open=form.expanded.includes(subject.id),keys=subjectKeys(subject);
  const name=subject.id==='obg'?'Obstetrics & Gynaecology':subject.name;
  return `<div class="q-sub"><div class="q-sub-head">${box(name,keys,'qbank-subject',`data-subject="${subject.id}"`,selected,`${keys.length} groups`)}
    <button class="q-expand" data-action="qbank-expand" data-key="${subject.id}" aria-label="Topics for ${esc(name)}" aria-expanded="${open}">${open?'−':'+'}</button></div>
    ${open?`<div class="q-topic-list">${subject.topics.map(topic=>{
      const key=token(subject.id,topic,''),expanded=form.expanded.includes(key);
      return `<div><div class="q-sub-head">${box(topic,leaves(subject,topic),'qbank-topic',`data-subject="${subject.id}" data-topic="${esc(topic)}"`,selected)}
        <button class="q-expand" data-action="qbank-expand" data-key="${esc(key)}" aria-label="Subtopics for ${esc(topic)}" aria-expanded="${expanded}">${expanded?'−':'+'}</button></div>
        ${expanded?`<div class="v24-qbank-leaves">${[...(subject.chapters[topic]||[]),'@rest'].map(chapter=>{
          const leaf=token(subject.id,topic,chapter);
          return box(chapter==='@rest'?'Other questions in this topic':chapter,[leaf],'qbank-leaf',`data-key="${esc(leaf)}"`,selected);
        }).join('')}</div>`:''}</div>`;
    }).join('')}</div>`:''}</div>`;
}
export function applyQBankChecks(container=document){
  for(const input of container.querySelectorAll('.q-check input[data-partial]'))input.indeterminate=true;
}
async function pool(){
  const selection=new Set(form.selected),ids=[...new Set(form.selected.map(key=>JSON.parse(key)[0]))];
  const state=getState(),saved=new Set(state.savedQuestions),wrong=new Set(state.mistakeIds),attempted=new Set(state.answers.map(a=>a.id));
  return (await catalogs(ids)).filter(question=>{
    const subject=subjects.find(s=>s.id===question.subjectId);
    const chapter=subject?.chapters[question.topic]?.includes(question.chapter)?question.chapter:'@rest';
    return selection.has(token(question.subjectId,question.topic,chapter))
      &&(form.level==='all'||(Array.isArray(form.level)?form.level.includes(question.level):form.level===question.level))
      &&(form.type==='all'||form.type===question.questionType)
      &&(form.priority==='all'||question.priority>=4)
      &&(form.revision==='all'||form.revision==='saved'&&saved.has(question.id)||form.revision==='wrong'&&wrong.has(question.id)||form.revision==='new'&&!attempted.has(question.id))
      &&(!form.search||`${subject.name} ${question.topic} ${question.chapter}`.toLowerCase().includes(form.search.toLowerCase()));
  });
}
function requested(available){
  const count=form.count==='all'?available:Number(form.count==='manual'?form.manualCount:form.count);
  return Number.isInteger(count)&&count>0&&count<=MAX_QUESTIONS&&count<=available?count:0;
}
function customMarking(){
  const {correct=1,deduction=0}=getState().settings.customMarking||{};
  if(!Number.isFinite(correct)||!Number.isFinite(deduction)||correct<0||deduction<0||correct>100||deduction>100)return null;
  return {correct,wrong:-deduction};
}
function selectionMessage(available){
  if(!available)return 'Choose groups with matching questions to start.';
  if(!requested(available))return `Choose 1–${Math.min(available,MAX_QUESTIONS)} questions for this test.`;
  if(form.exam==='custom'&&!customMarking())return 'Set both marking values between 0 and 100.';
  return `${requested(available)} questions ready for a timed test.`;
}

export async function renderQBank(){
  sync();
  const matches=await pool(),selected=new Set(form.selected);
  const setting=getState().settings.customMarking||{correct:1,deduction:0};
  const levels=['Easy','Moderate','Hard'];
  return `${pageHeader('','Custom QBank','Build a timed test from your selected subjects and topics. Answers and metadata appear after submission.')}
    <div class="q-builder v24-qbank">
      <section class="card v24-qbank-tree">
        <div class="section-head"><h2>Subjects &amp; topics</h2><div class="flex-wrap">
          <button class="btn small secondary" data-action="qbank-all">Select all</button>
          <button class="btn small secondary" data-action="qbank-clear">Clear all</button>
        </div></div>
        <p class="muted tiny">${selected.size.toLocaleString('en-IN')} groups selected</p>
        ${subjects.map(subject=>tree(subject,selected)).join('')}
      </section>
      <section class="card v24-qbank-config">
        <h2>Test settings</h2>
        <fieldset><legend>Difficulty</legend><div class="v24-qbank-levels">
          ${levels.map(level=>`<label><input type="checkbox" value="${level}" data-qbank-level ${form.level==='all'||[form.level].flat().includes(level)?'checked':''}> ${level}</label>`).join('')}
        </div></fieldset>
        <div class="v24-qbank-fields">
          <label>Exam marking<select id="qbank-exam">${opts([['neetpg','NEET PG legacy'],['inicet','INI-CET legacy SBA'],['usmle','USMLE-style practice'],['custom','Custom marking']],form.exam)}</select></label>
          <label>Question type<select id="qbank-type">${opts([['all','Mixed'],['text','Text only'],['image','Image only']],form.type)}</select></label>
          <label>Attempts<select id="qbank-revision">${opts([['all','All questions'],['new','Unattempted'],['saved','Saved questions'],['wrong','Previously incorrect']],form.revision)}</select></label>
          <label>Priority<select id="qbank-priority">${opts([['all','All questions'],['high','High-yield candidates']],form.priority)}</select></label>
          <label>Filter topic names<input id="qbank-search" value="${esc(form.search)}" placeholder="Search selected topics"></label>
          <label>Question count<select id="qbank-count">${opts(presets.map(key=>[key,key==='all'?'All matching':key==='manual'?'Enter manually':key]),form.count)}</select></label>
          <label id="qbank-manual-field" ${form.count==='manual'?'':'hidden'}>Manual count<input id="qbank-manualCount" type="number" min="1" max="${MAX_QUESTIONS}" step="1" value="${esc(form.manualCount)}"></label>
        </div>
        <div id="qbank-marking-fields" ${form.exam==='custom'?'':'hidden'}>
          <div class="v24-qbank-fields">
            <label>Points per correct answer (+)<input id="qbank-correct" type="number" min="0" max="100" step="any" value="${esc(setting.correct)}"></label>
            <label>Deduction per wrong answer (−)<input id="qbank-deduction" type="number" min="0" max="100" step="any" value="${esc(setting.deduction)}"></label>
          </div><p class="muted tiny">Unanswered questions score zero.</p>
        </div>
        <p id="qbank-marking-note" class="muted tiny">${markingNote()}</p>
        <div class="v24-qbank-summary">
          <p id="qbank-match" aria-live="polite">${matches.length.toLocaleString('en-IN')} matching MCQs</p>
          <p id="qbank-validation" class="muted tiny">${selectionMessage(matches.length)}</p>
          <button class="btn primary" data-action="qbank-start" ${!requested(matches.length)||form.exam==='custom'&&!customMarking()?'disabled':''}>Generate Practice Test</button>
        </div>
      </section>
    </div>`;
}
function markingNote(){
  if(form.exam==='usmle')return 'Practice score: 1 point per correct answer. No official scaled score.';
  if(form.exam==='custom')return 'Custom marking is saved on this device.';
  return 'Legacy practice scoring. This is not a claim about current official exam rules.';
}
let seq=0;
async function refresh(restore){
  const n=++seq,html=await renderQBank();
  if(n!==seq||!location.pathname.startsWith('/qbank/'))return;
  const view=document.getElementById('view');
  view.innerHTML=html;
  applyQBankChecks(view);
  if(restore){
    const {action,key,subject,topic}=restore;
    [...view.querySelectorAll(`[data-action="${action}"]`)].find(node=>node.dataset.key===key&&node.dataset.subject===subject&&node.dataset.topic===topic)?.focus({preventScroll:true});
  }
}
async function updateSummary(){
  const n=++seq,matches=await pool();
  if(n!==seq)return;
  const match=document.getElementById('qbank-match');
  if(!match)return;
  match.textContent=matches.length.toLocaleString('en-IN')+' matching MCQs';
  document.getElementById('qbank-validation').textContent=selectionMessage(matches.length);
  document.querySelector('[data-action=qbank-start]').disabled=!requested(matches.length)||form.exam==='custom'&&!customMarking();
}
export async function updateQBankSearch(value){form.search=value;save();await updateSummary()}
export async function qbankAction(action,el){
  const {key,topic,subject:subjectId}=el.dataset;
  const subject=subjects.find(s=>s.id===subjectId);
  if(action==='qbank-expand')form.expanded=form.expanded.includes(key)?form.expanded.filter(x=>x!==key):[...form.expanded,key];
  else if(action==='qbank-all')form.selected=all;
  else if(action==='qbank-clear')form.selected=[];
  else if(action==='qbank-subject'&&subject){
    toggle(subjectKeys(subject),el.checked);
    if(el.checked&&!form.expanded.includes(subject.id))form.expanded.push(subject.id);
  }else if(action==='qbank-topic'&&subject)toggle(leaves(subject,topic),el.checked);
  else if(action==='qbank-leaf')toggle([key],el.checked);
  else if(action==='qbank-start'){
    const matches=await pool(),count=requested(matches.length);
    const marking=form.exam==='custom'?customMarking():null;
    if(!count||form.exam==='custom'&&!marking){toast(selectionMessage(matches.length),'error');return true}
    const questions=sampleMixed(matches,count).map(q=>q.id);
    await prepareTest({exam:form.exam,kind:'qbank',title:'Custom QBank Test',questions,count,minutes:Math.ceil(count*(form.exam==='inicet'?.9:210/180)),sections:1,marking});
    return true;
  }else return false;
  save();
  await refresh({action,key,topic,subject:subjectId});
  return true;
}
export function qbankControlChanged(el){
  if(el.matches('[data-qbank-level]')){
    form.level=[...document.querySelectorAll('[data-qbank-level]:checked')].map(input=>input.value);
  }else{
    const key=el.id.replace('qbank-','');
    if(['correct','deduction'].includes(key)){
      const value=el.value===''?null:Number(el.value);
      update(state=>{state.settings.customMarking={correct:1,deduction:0,...state.settings.customMarking,[key]:value}});
    }else if(['exam','type','revision','priority','count','manualCount'].includes(key))form[key]=el.value;
    else return;
    document.getElementById('qbank-manual-field').hidden=form.count!=='manual';
    document.getElementById('qbank-marking-fields').hidden=form.exam!=='custom';
    document.getElementById('qbank-marking-note').textContent=markingNote();
  }
  save();
  updateSummary().catch(error=>toast(error.message,'error'));
}

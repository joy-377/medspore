import {practiceMinutes} from '/data/config/exams.js';
import {icon} from '../core/icons.js';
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
const keysBySubject=new Map(subjects.map(subject=>[subject.id,subject.topics.flatMap(topic=>leaves(subject,topic))]));
const subjectKeys=subject=>keysBySubject.get(subject.id);
const all=subjects.flatMap(subjectKeys);
function toggle(keys,on){
  const selected=new Set(form.selected);
  for(const key of keys)on?selected.add(key):selected.delete(key);
  form.selected=[...selected];
}
const opts=(items,value)=>items.map(([key,label])=>`<option value="${esc(key)}" ${key===value?'selected':''}>${esc(label)}</option>`).join('');

let priorQuery=null;
let showAllSubjects=false;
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
function tree(subject,selected,compact){
  const open=form.expanded.includes(subject.id),keys=subjectKeys(subject);
  const name=subject.id==='obg'?'Obstetrics & Gynaecology':subject.name;
  return `<div class="q-sub v24-subject-${subject.slug}${compact?' v25-compact-extra':''}"><div class="q-sub-head">${box(name,keys,'qbank-subject',`data-subject="${subject.id}"`,selected,`${subject[form.type==='text'?'textCount':form.type==='image'?'imageCount':'sampleCount'].toLocaleString('en-IN')} MCQs in subject`)}
    <button class="q-expand" data-action="qbank-expand" data-key="${subject.id}" aria-label="Topics for ${esc(name)}" aria-expanded="${open}">${icon('chevron')}</button></div>
    ${open?`<div class="q-topic-list v26-topic-list" role="group" aria-label="Topics in ${esc(name)}">${subject.topics.map(topic=>{
      const key=token(subject.id,topic,''),expanded=form.expanded.includes(key);
      return `<section class="v26-topic" aria-label="${esc(topic)}"><div class="q-sub-head">${box(topic,leaves(subject,topic),'qbank-topic',`data-subject="${subject.id}" data-topic="${esc(topic)}"`,selected,`${subject.topicCounts[topic]} MCQs in topic`)}
        <button class="q-expand" data-action="qbank-expand" data-key="${esc(key)}" aria-label="Subtopics for ${esc(topic)}" aria-expanded="${expanded}">${icon('chevron')}</button></div>
        ${expanded?`<div class="v24-qbank-leaves" role="group" aria-label="Subtopics in ${esc(topic)}">${[...(subject.chapters[topic]||[]),'@rest'].map(chapter=>{
          const leaf=token(subject.id,topic,chapter);
          return box(chapter==='@rest'?'Other questions in this topic':chapter,[leaf],'qbank-leaf',`data-key="${esc(leaf)}"`,selected);
        }).join('')}</div>`:''}</section>`;
    }).join('')}</div>`:''}</div>`;
}
export function applyQBankChecks(container=document){
  for(const input of container.querySelectorAll('.q-check input[data-partial]'))input.indeterminate=true;
}
function registryCount(){
  const selected=new Set(form.selected);
  if(!selected.size)return 0;
  const everyLevel=form.level==='all'||['Easy','Moderate','Hard'].every(level=>Array.isArray(form.level)&&form.level.includes(level));
  if(!everyLevel||form.priority!=='all'||form.revision!=='all'||form.search)return null;
  const complete=subjects.filter(subject=>subjectKeys(subject).every(key=>selected.has(key)));
  if(complete.reduce((sum,subject)=>sum+subjectKeys(subject).length,0)!==selected.size)return null;
  const field=form.type==='text'?'textCount':form.type==='image'?'imageCount':'sampleCount';
  return complete.reduce((sum,subject)=>sum+subject[field],0);
}
async function pool(){
  const {selected,level,type,priority,revision,search}=form;
  const selection=new Set(selected),ids=[...new Set(selected.map(key=>JSON.parse(key)[0]))];
  const state=getState();
  const saved=revision==='saved'?new Set(state.savedQuestions):null;
  const wrong=revision==='wrong'?new Set(state.mistakeIds):null;
  const attempted=revision==='new'?new Set(state.answers.map(a=>a.id)):null;
  const searchText=search.toLowerCase(), subjectIndex=new Map(subjects.map(subject=>[subject.id,subject]));
  return (await catalogs(ids)).filter(question=>{
    if(level!=='all'&&!(Array.isArray(level)?level.includes(question.level):level===question.level))return false;
    if(type!=='all'&&type!==question.questionType||priority!=='all'&&question.priority<4)return false;
    if(saved&&!saved.has(question.id)||wrong&&!wrong.has(question.id)||attempted?.has(question.id))return false;
    const subject=subjectIndex.get(question.subjectId);
    const chapter=subject?.chapters[question.topic]?.includes(question.chapter)?question.chapter:'@rest';
    return selection.has(token(question.subjectId,question.topic,chapter))
      &&(!searchText||`${subject.name} ${question.topic} ${question.chapter}`.toLowerCase().includes(searchText));
  });
}
async function matchCount(){
  return registryCount()??(await pool()).length;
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
  const count=await matchCount(),selected=new Set(form.selected);
  const setting=getState().settings.customMarking||{correct:1,deduction:0};
  const levels=['Easy','Moderate','Hard'];
  const selectedSubjects=subjects.filter(subject=>subjectKeys(subject).some(key=>selected.has(key)));
  const expandedSubjects=subjects.filter(subject=>form.expanded.includes(subject.id));
  const compactSubjects=new Set([...new Set([...expandedSubjects,...selectedSubjects,...subjects])].slice(0,4));
  return `${pageHeader('','Custom Question Bank','Build a timed test from your selected subjects and topics. Answers and metadata appear after submission.')}
    <div class="q-builder v24-qbank">
      <section class="card v24-qbank-tree">
        <div class="section-head"><h2>Subjects &amp; topics</h2><div class="flex-wrap">
          <button class="btn small secondary" data-action="qbank-all">Select all</button>
          <button class="btn small secondary" data-action="qbank-clear">Clear all</button>
        </div></div>
        <p class="muted tiny">${selectedSubjects.length} of ${subjects.length} subjects selected</p>
        ${subjects.map(subject=>tree(subject,selected,!showAllSubjects&&!compactSubjects.has(subject))).join('')}
        <button class="btn secondary v25-expand-subjects" type="button" aria-expanded="${showAllSubjects}" data-action="qbank-show-subjects">${showAllSubjects?'Show fewer subjects':`Show all ${subjects.length} subjects`} ${icon('chevron')}</button>
      </section>
      <section class="card v24-qbank-config">
        <h2>Test settings</h2>
        <fieldset><legend>Difficulty</legend><div class="v24-qbank-levels">
          ${levels.map(level=>`<label><input type="checkbox" value="${level}" data-qbank-level ${form.level==='all'||[form.level].flat().includes(level)?'checked':''}> ${level}</label>`).join('')}
        </div></fieldset>
        <div class="v24-qbank-fields v26-config-fields">
          <label><span>${icon('flag')} Exam marking</span><select id="qbank-exam">${opts([['neetpg','NEET PG legacy'],['inicet','INI-CET legacy SBA'],['usmle','USMLE-style practice'],['custom','Custom marking']],form.exam)}</select></label>
          <label><span>${icon('layers')} Question type</span><select id="qbank-type">${opts([['all','Mixed'],['text','Text only'],['image','Image only']],form.type)}</select></label>
          <label><span>${icon('rotate')} Attempts</span><select id="qbank-revision">${opts([['all','All questions'],['new','Unattempted'],['saved','Saved questions'],['wrong','Previously incorrect']],form.revision)}</select></label>
          <label><span>${icon('zap')} Priority</span><select id="qbank-priority">${opts([['all','All questions'],['high','High-yield candidates']],form.priority)}</select></label>
          <label><span>${icon('search')} Filter topic names</span><input id="qbank-search" value="${esc(form.search)}" placeholder="Search selected topics"></label>
          <label><span>${icon('grid')} Question count</span><select id="qbank-count">${opts(presets.map(key=>[key,key==='all'?'All matching':key==='manual'?'Enter manually':key]),form.count)}</select></label>
          <label id="qbank-manual-field" ${form.count==='manual'?'':'hidden'}>Manual count<input id="qbank-manualCount" type="number" min="1" max="${MAX_QUESTIONS}" step="1" value="${esc(form.manualCount)}"></label>
        </div>
        <div id="qbank-marking-fields" ${form.exam==='custom'?'':'hidden'}>
          <div class="v24-qbank-fields">
            <label>Points per correct answer (+)<input id="qbank-correct" type="number" min="0" max="100" step="any" value="${esc(setting.correct)}"></label>
            <label>Deduction per wrong answer (−)<input id="qbank-deduction" type="number" min="0" max="100" step="any" value="${esc(setting.deduction)}"></label>
          </div><p class="muted tiny">Unanswered questions score zero.</p>
        </div>
        <p id="qbank-marking-note" class="muted">${markingNote()}</p>
        <div class="v24-qbank-summary">
          <p id="qbank-match" aria-live="polite">${count.toLocaleString('en-IN')} matching MCQs</p>
          <p id="qbank-validation" class="muted tiny">${selectionMessage(count)}</p>
          <button class="btn primary" data-action="qbank-start" ${starting||!requested(count)||form.exam==='custom'&&!customMarking()?'disabled':''}>${starting?'Preparing test…':'Generate Practice Test'}</button>
        </div>
      </section>
    </div>`;
}
function markingNote(){
  if(form.exam==='usmle')return 'Practice score: 1 point per correct answer. No official scaled score.';
  if(form.exam==='custom')return 'Custom marking is saved on this device.';
  return 'Scoring and timing use the selected practice configuration. These are not official exam settings.';
}
let seq=0,starting=false;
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
  const n=++seq,count=await matchCount();
  if(n!==seq)return;
  const match=document.getElementById('qbank-match');
  if(!match)return;
  match.textContent=count.toLocaleString('en-IN')+' matching MCQs';
  document.getElementById('qbank-validation').textContent=selectionMessage(count);
  document.querySelector('[data-action=qbank-start]').disabled=starting||!requested(count)||form.exam==='custom'&&!customMarking();
}
export async function updateQBankSearch(value){form.search=value;save();await updateSummary()}
export async function qbankAction(action,el){
  const {key,topic,subject:subjectId}=el.dataset;
  const subject=subjects.find(s=>s.id===subjectId);
  if(action==='qbank-show-subjects')showAllSubjects=!showAllSubjects;
  else if(action==='qbank-expand')form.expanded=form.expanded.includes(key)?form.expanded.filter(x=>x!==key):[...form.expanded,key];
  else if(action==='qbank-all')form.selected=all;
  else if(action==='qbank-clear')form.selected=[];
  else if(action==='qbank-subject'&&subject){
    toggle(subjectKeys(subject),el.checked);
    if(el.checked&&!form.expanded.includes(subject.id))form.expanded.push(subject.id);
  }else if(action==='qbank-topic'&&subject)toggle(leaves(subject,topic),el.checked);
  else if(action==='qbank-leaf')toggle([key],el.checked);
  else if(action==='qbank-start'){
    if(starting)return true;
    starting=true;
    const request=seq, url=location.href;
    el.disabled=true;
    el.textContent='Preparing test…';
    el.setAttribute('aria-busy','true');
    try{
      const matches=await pool();
      if(request!==seq||location.href!==url)return true;
      const count=requested(matches.length), marking=form.exam==='custom'?customMarking():null;
      if(!count||form.exam==='custom'&&!marking){toast(selectionMessage(matches.length),'error');return true}
      const questions=sampleMixed(matches,count).map(q=>q.id);
      await prepareTest({exam:form.exam,kind:'qbank',title:'Custom QBank Test',questions,count,minutes:practiceMinutes(form.exam,count),sections:1,marking});
    } finally {
      starting=false;
      el.removeAttribute('aria-busy');
      if(location.href===url){
        const button=document.querySelector('[data-action=qbank-start]');
        if(button)button.textContent='Generate Practice Test';
        await updateSummary();
      }
    }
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

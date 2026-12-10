import {today} from './helpers.js';
const KEY='medspore-v1-state';
let scope='guest';const scopedKey=()=>scope==='guest'?KEY:`${KEY}:user:${scope}`;
const defaults=()=>({settings:{theme:'system',sound:true,dailyGoal:50,reminders:false,reminderTime:'20:00',pushDaily:true,pushUpdates:false},profile:{name:'Medical Student',photo:'',exam:'neetpg'},answers:[],savedQuestions:[],savedArticles:[],savedNotes:[],questionNotes:{},mistakeIds:[],results:[],flashcards:{},inbox:[],activeTest:null,preparedTest:null,activePractice:null,activity:{},lastPage:'/',schemaVersion:1});
let state=defaults();
try{const old=JSON.parse(localStorage.getItem(scopedKey())||'null');if(old&&typeof old==='object')state={...state,...old,settings:{...state.settings,...old.settings},profile:{...state.profile,...old.profile}}}catch{}
let savedTimeout=null;const observers=new Set();
export function getState(){return state}
export function update(fn){const draft=structuredClone(state);fn(draft);state=draft;persist();for(const o of observers)try{o(state)}catch(e){console.warn('state observer',e)}}
export function subscribe(fn){observers.add(fn);return()=>observers.delete(fn)}
function persist(){clearTimeout(savedTimeout);savedTimeout=setTimeout(()=>{try{localStorage.setItem(scopedKey(),JSON.stringify(state))}catch(e){console.warn('Local data storage full',e);window.dispatchEvent(new CustomEvent('medspore-storage-error'))}},100)}
export function flush(){clearTimeout(savedTimeout);try{localStorage.setItem(scopedKey(),JSON.stringify(state))}catch{}}
export function setStorageScope(uid){const next=uid||'guest';if(next===scope)return;flush();scope=next;let fresh=defaults();try{let value=JSON.parse(localStorage.getItem(scopedKey())||'null');if(value&&typeof value==='object')fresh={...fresh,...value,settings:{...fresh.settings,...value.settings},profile:{...fresh.profile,...value.profile}}}catch{}state=fresh;for(const o of observers)o(state)}
export function resetState(){state=defaults();persist();for(const o of observers)o(state)}
export function mergeCloud(remote){if(!remote||typeof remote!=='object')return;update(s=>{s.answers=unique([...s.answers,...(remote.answers||[])],'eventId');s.savedQuestions=[...new Set([...s.savedQuestions,...(remote.savedQuestions||[])])];s.savedArticles=[...new Set([...s.savedArticles,...(remote.savedArticles||[])])];s.savedNotes=[...new Set([...s.savedNotes,...(remote.savedNotes||[])])];s.mistakeIds=[...new Set([...s.mistakeIds,...(remote.mistakeIds||[])])];s.questionNotes={...(remote.questionNotes||{}),...s.questionNotes};s.results=unique([...s.results,...(remote.results||[])],'id');s.profile={...s.profile,...remote.profile,photo:s.profile.photo||''};s.settings={...s.settings,...remote.settings};s.activity={...(remote.activity||{}),...s.activity};s.inbox=unique([...s.inbox,...(remote.inbox||[])],'id')})}
function storedGuest() {
  try { return JSON.parse(localStorage.getItem(KEY)||'null'); } catch { return null; }
}
export function canCopyGuestProgress() {
  const guest=storedGuest();
  return scope!=='guest'&&Boolean(guest&&(guest.answers?.length||guest.results?.length||
    guest.savedQuestions?.length||guest.savedArticles?.length||guest.savedNotes?.length));
}
export function copyGuestProgress() {
  if(!canCopyGuestProgress())return false;
  const guest=storedGuest();
  update(account=>{
    const known=new Set(account.answers.map(answer=>answer.eventId));
    for(const answer of guest.answers||[]){
      if(!answer.eventId||known.has(answer.eventId))continue;
      account.answers.push(answer);
      known.add(answer.eventId);
      if(answer.date)account.activity[answer.date]=(account.activity[answer.date]||0)+1;
    }
    for(const key of ['savedQuestions','savedArticles','savedNotes','mistakeIds'])
      account[key]=[...new Set([...account[key],...(guest[key]||[])])];
    account.results=unique([...(guest.results||[]),...account.results],'id')
      .sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,120);
  });
  flush();
  return true;
}
function unique(list,key){return [...new Map(list.filter(Boolean).map((x,i)=>[x[key]||i,x])).values()]}
export function markAnswer(q,choice,seconds=0,mode='practice',sessionDate){const eventId=`${q.id}:${mode}:${Date.now()}:${Math.random().toString(36).slice(2,7)}`;update(s=>{s.answers.push({eventId,id:q.id,subjectId:q.subjectId,topic:q.topic,correct:choice===q.correctIndex,choice,mode,seconds,...(mode==='daily'?{sessionDate}:{}),date:today(),at:Date.now()});if(choice!==q.correctIndex&&!s.mistakeIds.includes(q.id))s.mistakeIds.push(q.id);if(choice===q.correctIndex&&s.mistakeIds.includes(q.id))s.mistakeIds=s.mistakeIds.filter(x=>x!==q.id);s.activity[today()]=(s.activity[today()]||0)+1})}
export function toggleArray(key,id){update(s=>{s[key]=s[key].includes(id)?s[key].filter(x=>x!==id):[...s[key],id]});return getState()[key].includes(id)}
export function recordTest(result){update(s=>{if(s.results.some(old=>old.id===result.id))return;s.results.unshift(result);s.results=s.results.slice(0,120);if(s.activeTest?.id===result.id)s.activeTest=null;result.reviews.forEach(r=>{if(r.answer!==null){s.answers.push({eventId:`${result.id}:${r.id}`,id:r.id,subjectId:r.subjectId,topic:r.topic,correct:r.correct,choice:r.answer,mode:'mock',seconds:r.seconds||0,date:today(),at:Date.now()});s.activity[today()]=(s.activity[today()]||0)+1;if(!r.correct&&!s.mistakeIds.includes(r.id))s.mistakeIds.push(r.id);if(r.correct)s.mistakeIds=s.mistakeIds.filter(x=>x!==r.id)}})})}
export function studyStats(){const s=getState(),answers=s.answers;const solved=answers.length,correct=answers.filter(x=>x.correct).length;const days=Object.keys(s.activity).filter(k=>s.activity[k]>0).sort().reverse();let streak=0;let cursor=new Date(today()+"T00:00:00Z");if(!(s.activity[today()]>0))cursor.setUTCDate(cursor.getUTCDate()-1);while(true){const d=`${cursor.getUTCFullYear()}-${String(cursor.getUTCMonth()+1).padStart(2,'0')}-${String(cursor.getUTCDate()).padStart(2,'0')}`;if(!s.activity[d])break;streak++;cursor.setUTCDate(cursor.getUTCDate()-1)};let totals={};for(const a of answers){totals[a.subjectId]||={correct:0,total:0};totals[a.subjectId].total++;if(a.correct)totals[a.subjectId].correct++}const zones=Object.entries(totals).filter(([,v])=>v.total>=3).sort((a,b)=>a[1].correct/a[1].total-b[1].correct/b[1].total);const timed=answers.filter(a=>a.mode!=='daily'&&Number.isFinite(Number(a.seconds))&&Number(a.seconds)>0);const avg=timed.length?Math.round(timed.reduce((total,a)=>total+Number(a.seconds),0)/timed.length):0;return {solved,correct,accuracy:solved?Math.round(correct/solved*100):0,days:days.length,dailyAvg:days.length?Math.round(solved/days.length):0,todayCount:s.activity[today()]||0,streak,avgSeconds:avg,strongest:zones.at(-1)?.[0],weakest:zones[0]?.[0],zones:totals}}

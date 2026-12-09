export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const today=()=>new Date(Date.now()+19800000).toISOString().slice(0,10);
export const dateOffset=(offset=0)=>new Date(Date.now()+19800000+offset*86400000).toISOString().slice(0,10);
export const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
export const pct=(a,b)=>b?Math.round(100*a/b):0;
export const safeInt=(n,fallback=0)=>Number.isFinite(Number(n))?Math.trunc(Number(n)):fallback;
export const fmtTime=seconds=>{seconds=Math.max(0,Math.floor(seconds));return `${String(Math.floor(seconds/3600)).padStart(2,'0')}:${String(Math.floor(seconds%3600/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`};
export const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
export const shuffle=(arr,seed=Date.now())=>{const a=[...arr];let x=seed>>>0;for(let i=a.length-1;i>0;i--){x^=x<<13;x^=x>>>17;x^=x<<5;const j=(x>>>0)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
export const debounced=(fn,ms=250)=>{let t;return(...args)=>{clearTimeout(t);t=setTimeout(()=>fn(...args),ms)}};
export function textPreview(s,max=105){s=String(s||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();return s.length>max?s.slice(0,max-1)+'…':s}
export function protectUrl(s){try{const u=new URL(s,location.origin);return u.origin===location.origin?u.pathname+u.search:'#'}catch{return '#'}}

// The answer-speed clock is separate from the exam deadline. Only foreground
// intervals up to five minutes contribute to a newly recorded duration.
let answerClock={key:null,started:0,elapsed:0};
const foreground=()=>typeof document!=='undefined'&&document.visibilityState!=='hidden';
function pauseAnswerClock(){
  if(answerClock.started>0){
    answerClock.elapsed+=Math.min(300000,Math.max(0,Date.now()-answerClock.started));
    answerClock.started=0;
  }
}
export function beginAnswerClock(key){
  if(answerClock.key===key)return;
  answerClock={key,started:key&&foreground()?Date.now():0,elapsed:0};
}
export function takeAnswerSeconds(){
  pauseAnswerClock();
  const seconds=Math.round(answerClock.elapsed/1000);
  answerClock={key:null,started:0,elapsed:0};
  return seconds;
}
if(typeof document!=='undefined')document.addEventListener?.('visibilitychange',()=>{
  if(!foreground())pauseAnswerClock();
  else if(answerClock.key&&!answerClock.started)answerClock.started=Date.now();
});

export function rankedPracticeTopics(answers) {
  const totals = new Map();
  for (const answer of answers) {
    if (!answer.topic || !answer.subjectId) continue;
    const key = JSON.stringify([answer.subjectId, answer.topic]);
    const topic = totals.get(key) || {id: answer.subjectId, topic: answer.topic, n: 0, c: 0};
    topic.n++;
    if (answer.correct) topic.c++;
    totals.set(key, topic);
  }
  return [...totals.values()].filter(topic => topic.n >= 3 && topic.c < topic.n)
    .sort((a, b) => a.c / a.n - b.c / b.n || b.n - a.n);
}

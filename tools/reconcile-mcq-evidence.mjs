// Read-only. Keep incoming reviews and this command's output outside the public checkout.
import {createHash} from 'node:crypto';
import {existsSync,readFileSync} from 'node:fs';
import {subjects} from '../data/subjects/registry.js';
import {buildSolved,questionFingerprint} from './build-solved.mjs';

const root=new URL('../',import.meta.url);
const read=path=>JSON.parse(readFileSync(new URL(path,root),'utf8'));
const baseline=read('tools/baselines/known-question-defects.json');
const duplicateOptions=new Set(baseline.duplicateOptions);
const incompleteSubtopic=new Set(baseline.incompleteSubtopic);
const catalogue=new Map(), legacy=new Map();
for(const subject of subjects){
  const {default:questions}=await import(`../data/subjects/${subject.id}.js`);
  for(const question of questions){
    const record={question,subject};
    catalogue.set(question.questionId,record);
    legacy.set(question.id,record);
  }
}

const argument=process.argv[2];
if(argument==='--structural-holds'){
  const normalize=text=>text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const records=[];
  for(const id of [...new Set([...duplicateOptions,...incompleteSubtopic])].sort((a,b)=>a-b)){
    const {question:q,subject}=catalogue.get(id);
    const groups=new Map();
    q.options.forEach((text,index)=>{
      const key=normalize(text);
      groups.set(key,[...(groups.get(key)||[]),{index,text}]);
    });
    records.push({questionId:id,legacyId:q.id,questionSha256:questionFingerprint(q),subject:subject.name,
      topicId:q.topicId,topic:q.topic,chapter:q.chapter,subtopic:q.subtopic??null,subtopicId:q.subtopicId??null,
      practiceSubtopicId:q.practiceSubtopicId??null,
      duplicateOptions:duplicateOptions.has(id)?[...groups.values()].filter(group=>group.length>1):[],
      incompleteSubtopic:incompleteSubtopic.has(id),
      availableGroups:incompleteSubtopic.has(id)?subject.chapters[q.topic]||[]:[]});
  }
  console.log(JSON.stringify({count:records.length,duplicateOptions:duplicateOptions.size,
    incompleteSubtopic:incompleteSubtopic.size,records},null,2));
}else{
  if(!argument)throw new Error('Usage: node tools/reconcile-mcq-evidence.mjs /private/reviews.json | --structural-holds');
  const input=JSON.parse(readFileSync(argument,'utf8'));
  if(input.version!==1||!Array.isArray(input.records))throw new Error('Expected version 1 and a records array.');
  const ids=input.records.map(row=>catalogue.get(row?.questionId)?.question.questionId??
    legacy.get(row?.legacyId)?.question.questionId);
  const frequency=new Map();
  for(const id of ids)frequency.set(id,(frequency.get(id)||0)+1);
  const records=[],candidates=[];
  for(const [index,row] of input.records.entries()){
    const id=ids[index];
    try{
      const record=catalogue.get(id);
      if(!record||(row.questionId!=null&&row.questionId!==id)||
          (row.legacyId!=null&&row.legacyId!==record.question.id))throw new Error('IDs do not identify the same current record.');
      if(frequency.get(id)>1)throw new Error('Duplicate decision for the current permanent ID.');
      if(row.decision!=='accept')throw new Error('No scoped acceptance decision.');
      if(duplicateOptions.has(id)||incompleteSubtopic.has(id))throw new Error('Current structural hold.');
      const {question:q,subject}=record;
      const date=new Date(row.reviewedOn);
      if(!Number.isFinite(date.getTime())||date.toISOString().slice(0,10)!==row.reviewedOn)throw new Error('Invalid review date.');
      if(questionFingerprint(q)!==row.questionSha256)throw new Error('Current full fingerprint differs.');
      const media=[q.media,q.explanation?.media,...(q.explanation?.visuals||[])].filter(Boolean);
      const confirmed=new Map((row.media||[]).map(item=>[item.path,item.sha256]));
      if(confirmed.size!==new Set(media.map(item=>item.src)).size)throw new Error('Provide the exact complete media list.');
      for(const item of media){
        if(!/^\/assets\/[a-z\d/_-]+\.(?:png|jpe?g|webp|svg|gif)$/i.test(item.src))throw new Error('Unexpected media path.');
        const digest=createHash('sha256').update(readFileSync(new URL('.'+item.src,root))).digest('hex');
        if(confirmed.get(item.src)!==digest)throw new Error('Missing or changed media digest.');
      }
      const candidate={questionId:id,questionSha256:row.questionSha256,reviewedOn:row.reviewedOn,
        evidence:Object.fromEntries(['medical','rights','privacy'].map(key=>[key,row.evidence?.[key]])),
        approvedMedia:[...confirmed.keys()]};
      await buildSolved({reviews:[candidate],subjects:[subject],loadBank:async()=>[q],
        exists:path=>existsSync(new URL('.'+path,root)),emit(){}});
      candidates.push(candidate);
      records.push({index,questionId:id,status:'matched-for-owner-review'});
    }catch(error){records.push({index,questionId:id??null,status:'unresolved',reason:error.message})}
  }
  console.log(JSON.stringify({submitted:records.length,matched:candidates.length,unresolved:records.length-candidates.length,
    note:'Matched rows need owner verification of the underlying records. No eligibility or site files were written.',
    records,candidates},null,2));
}

import assert from 'node:assert/strict';
import {test} from 'node:test';
import {buildSolved,questionFingerprint} from '../tools/build-solved.mjs';

const path='/assets/approved-test.png';
const question={
  questionId:101,topicId:'T-01',topic:'Test topic',subtopic:'Test only',level:'Easy',
  prompt:'Synthetic <reference> for generator testing',options:['A','B','C','D'],correctIndex:2,
  explanation:{quick:'Quick fixture',details:['Detail fixture'],ruleOut:['First','Second','Fourth']},
  media:{src:path,credit:'Test fixture',alt:'Fixture figure',license:'Test only',source:'https://example.test/credit'}
};
const approved={questionId:101,questionSha256:questionFingerprint(question),reviewedOn:'2026-12-08',approvedMedia:[path],evidence:{medical:'fixture',rights:'fixture',privacy:'fixture'}};
const subject={id:'test',slug:'test',name:'Test subject',topics:['Test topic']};
const options={subjects:[subject],loadBank:async()=>[question],exists:src=>src===path,emit(){}};

test('empty approval ledger generates no public pages',async()=>{
  assert.deepEqual(await buildSolved({...options,reviews:[],emit:()=>assert.fail('unexpected page')}),[]);
});
test('reviewed synthetic item renders complete escaped HTML, credit and stable anchor',async()=>{
  const generated=new Map();
  const routes=await buildSolved({...options,reviews:[approved],emit:(route,_title,_description,html)=>generated.set(route,html)});
  assert.deepEqual(routes,['/solved-mcqs/test/t-01/','/solved-mcqs/test/','/solved-mcqs/']);
  const page=generated.get(routes[0]);
  for(const text of ['id="q-101"','&lt;reference&gt;','Correct answer: C. C','Quick Explanation','Detailed Explanation',
    'Why Others Are Incorrect','Test fixture','/assets/approved-test.png','Practice related MCQs']){
    assert(page.includes(text),text);
  }
});
test('medical, rights and privacy evidence and all visible media are required',async()=>{
  await assert.rejects(buildSolved({...options,reviews:[{...approved,evidence:{rights:'fixture'}}]}),/Missing approval/);
  await assert.rejects(buildSolved({...options,reviews:[{...approved,approvedMedia:[]}]}),/Unapproved/);
  await assert.rejects(buildSolved({...options,reviews:[approved],holdIds:[101]}),/content hold/);
});
test('pagination follows reviewed ledger order and keeps permanent question anchors',async()=>{
  const bank=Array.from({length:26},(_,i)=>({...question,questionId:101+i,media:null}));
  const reviews=bank.map(q=>({...approved,questionId:q.questionId,questionSha256:questionFingerprint(q)})).reverse();
  const generated=new Map();
  await buildSolved({...options,reviews,loadBank:async()=>bank,emit:(route,_t,_d,html)=>generated.set(route,html)});
  assert(generated.get('/solved-mcqs/test/t-01/').includes('href="/solved-mcqs/test/t-01/page/2/"'));
  assert(generated.get('/solved-mcqs/test/t-01/page/2/').includes('id="q-101"'));
});
test('changes to a reviewed record require a new review and emit no partial pages',async()=>{
  const changed={...question,prompt:'Changed fixture'};
  await assert.rejects(buildSolved({...options,reviews:[approved],loadBank:async()=>[changed],
    emit:()=>assert.fail('unexpected page')}),/Review fingerprint changed/);
});

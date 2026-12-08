import {getTestPreset,prepareFmgeSpecification} from '../data/config/exams.js';
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {examClock,scoreReviews} from '../js/core/exam-rules.js';

test('decimal positive and negative marks, with blanks excluded from accuracy',()=>{
  const review=[{answer:0,correct:true},{answer:3,correct:false},{answer:null,correct:false}];
  assert.deepEqual(scoreReviews(review,{correct:1.25,wrong:-0.35}),
    {correct:1,wrong:1,skipped:1,score:0.9,maxScore:3.75,accuracy:50});
});

test('all blanks and legacy fractional penalties are handled',()=>{
  assert.equal(scoreReviews([{answer:null}],{correct:1,wrong:-1/3}).accuracy,0);
  assert.equal(scoreReviews([{answer:2,correct:false}],{correct:1,wrong:-1/3}).score,-0.33);
});

test('deadlines advance multiple elapsed sections without extending the original clock',()=>{
  const exam={paused:false,section:0,sections:4,sectionSize:10,secondsPerSection:60,endsAt:60000};
  assert.deepEqual(examClock(exam,59999),{state:'current'});
  assert.deepEqual(examClock(exam,60000),{state:'advance',section:1,index:10,endsAt:120000,sectionBeganAt:60000});
  assert.deepEqual(examClock(exam,181000),{state:'advance',section:3,index:30,endsAt:240000,sectionBeganAt:180000});
  assert.deepEqual(examClock(exam,240000),{state:'finished'});
  assert.deepEqual(examClock({...exam,paused:true},240000),{state:'current'});
});

test('FMGE stays unavailable without a scoped official specification',()=>{
  assert.throws(()=>getTestPreset('fmge','full'),/official bulletin/);
  assert.throws(()=>prepareFmgeSpecification({bulletin:'https://example.test/bulletin'}),/official NBEMS/);
  assert.throws(()=>prepareFmgeSpecification({bulletin:'https://natboard.edu.in/test-fixture'}),/session and bulletin page/);
});

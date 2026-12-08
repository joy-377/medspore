import {readFileSync} from 'node:fs';
import {subjects} from '../data/subjects/registry.js';
import {questionFingerprint} from './build-solved.mjs';

const read = name => JSON.parse(readFileSync(new URL(name, import.meta.url), 'utf8'));
const defects = read('./baselines/known-question-defects.json');
const duplicateOptions = new Set(defects.duplicateOptions);
const incompleteSubtopic = new Set(defects.incompleteSubtopic);
const approved = new Map(read('./solved-eligibility.json').accepted.map(row => [row.questionId, row]));
const normalize = value => value.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const summaries = [];
const queue = [];

for (const subject of subjects) {
  const bank = (await import(`../data/subjects/${subject.id}.js`)).default;
  const summary = {subject: subject.id, count: bank.length, hold: 0, pendingReview: 0, ledgerEntries: 0};
  for (const question of bank) {
    const {questionId, topicId, media, explanation} = question;
    const flags = [];
    if (duplicateOptions.has(questionId)) flags.push('duplicate-options');
    if (incompleteSubtopic.has(questionId)) flags.push('incomplete-subtopic');
    if (!explanation?.quick || !explanation?.details?.length || explanation?.ruleOut?.length !== 3) flags.push('incomplete-explanation');
    if (explanation?.quick && explanation?.details?.some(line => normalize(line) === normalize(explanation.quick))) {
      flags.push('repeated-explanation');
    }
    const hasMedia = Boolean(media || explanation?.media || explanation?.visuals?.length);
    const questionSha256 = questionFingerprint(question);
    const status = flags.length ? 'hold' : approved.get(questionId)?.questionSha256 === questionSha256 ? 'ledgerEntries' : 'pendingReview';
    summary[status]++;
    queue.push({questionId, questionSha256, subject: subject.id, topicId, hasMedia, status, ...(flags.length ? {flags} : {})});
  }
  summaries.push(summary);
}

const result = {summaries, total: queue.length, acceptedLedgerEntries: approved.size};
if (process.argv.includes('--records')) result.queue = queue;
console.log(JSON.stringify(result, null, result.queue ? 0 : 2));

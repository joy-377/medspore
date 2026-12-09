import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync, readdirSync, lstatSync} from 'node:fs';
import {subjects} from '../data/subjects/registry.js';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root));
const baseline = name => JSON.parse(read('tools/baselines/' + name));
const rows = name => read('tools/baselines/' + name).toString().trimEnd().split('\n')
  .slice(1).map(row => row.split('\t'));
const digest = contents => createHash('sha256').update(contents).digest('hex');
const ids = values => [...values].sort((a, b) => a - b).join(',');
const normalise = value => value.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

const expectedRecords = new Map(rows('question-fingerprints.tsv')
  .map(([id, legacy, hash]) => [Number(id), {legacy, hash}]));
const counts = baseline('subject-counts.json');
const known = baseline('known-question-defects.json');
const duplicateOptions = new Set(known.duplicateOptions);
const incompleteSubtopic = new Set(known.incompleteSubtopic);
const imagePaths = new Map(rows('images.tsv').map(([path, hash, questionIds = '', visualIds = '']) =>
  [path, {hash, questionIds, visualIds}]));
const credits = JSON.parse(read('data/image-credits.json'));
const creditById = new Map(credits.map(credit => [credit.questionId, credit]));
const permanentIds = new Set();
const legacyIds = new Set();
const mediaLinks = new Map();
const visualLinks = new Map();

function recordLink(mapping, source, id) {
  assert.equal(typeof source, 'string', 'Missing media source for ' + id);
  const path = source.slice(1);
  assert(source.startsWith('/assets/') && imagePaths.has(path), 'Unprotected or missing media: ' + source);
  if (!mapping.has(path)) mapping.set(path, []);
  mapping.get(path).push(id);
}

for (const [file, hash] of Object.entries(baseline('registry-hashes.json'))) {
  assert.equal(digest(read(file)), hash, 'Changed protected registry or routing file: ' + file);
}
assert.equal(subjects.length, counts.length, 'Subject count changed');
assert.equal(credits.length, 7336, 'Image credit count changed');
assert.equal(creditById.size, credits.length, 'Duplicate image credit IDs');

for (const [index, subject] of subjects.entries()) {
  const expected = counts[index];
  assert.equal(subject.id, expected.id);
  const questions = (await import(new URL('data/subjects/' + subject.id + '.js', root))).default;
  const topics = new Set();
  const subtopics = new Set();
  let images = 0;
  let text = 0;
  for (const question of questions) {
    const id = question.questionId;
    const record = expectedRecords.get(id);
    assert(record && !permanentIds.has(id) && !legacyIds.has(question.id), 'Unexpected or duplicate MCQ ID: ' + id);
    assert.equal(question.id, record.legacy, 'Changed legacy ID: ' + id);
    assert(subject.id === question.subjectId && subject.topics.includes(question.topic), 'Invalid taxonomy: ' + id);
    topics.add(question.topic);
    subtopics.add(question.topicId + '|' + question.practiceSubtopicId);
    if (new Set(question.options.map(normalise)).size !== 4) {
      assert(duplicateOptions.has(id), 'New duplicate options: ' + id);
    }
    if (!question.subtopicId || !question.subtopic || !question.practiceSubtopicId) {
      assert(incompleteSubtopic.has(id), 'New incomplete subtopic: ' + id);
    }
    if (question.questionType === 'image') {
      images++;
      recordLink(mediaLinks, question.media?.src, id);
      const credit = creditById.get(id);
      assert(credit?.legacyId === question.id && credit.path === question.media.src, 'Invalid attribution: ' + id);
    } else {
      assert.equal(question.questionType, 'text');
      text++;
    }
    for (const visual of question.explanation?.visuals ?? []) recordLink(visualLinks, visual.src, id);
    assert.equal(digest(JSON.stringify(question)), record.hash, 'Changed question record: ' + id);
    permanentIds.add(id);
    legacyIds.add(question.id);
  }
  assert.deepEqual([text, images, questions.length, topics.size, subtopics.size],
    [expected.text, expected.image, expected.total, expected.topics, expected.subtopics], subject.id);
}
assert.equal(expectedRecords.size, 37989);
assert.equal(permanentIds.size, expectedRecords.size);
assert.equal(imagePaths.size, 8023);
let checkedImages = 0;
for (const [path, expected] of imagePaths) {
  assert(lstatSync(new URL(path, root)).isFile(), 'Image is not a regular file: ' + path);
  assert.equal(digest(read(path)), expected.hash, 'Changed image binary: ' + path);
  assert.equal(ids(mediaLinks.get(path) ?? []), expected.questionIds, 'Changed question-to-image mapping: ' + path);
  assert.equal(ids(visualLinks.get(path) ?? []), expected.visualIds, 'Changed explanation visual mapping: ' + path);
  checkedImages++;
}
const decorativeArt = JSON.parse(read('assets/ui-art/manifest.json'));
assert.equal(new Set(decorativeArt).size, decorativeArt.length, 'Duplicate decorative asset');
assert(decorativeArt.every(file => /^[a-z-]+\.svg$/.test(file) || /^medical-study(?:-small)?\.webp$/.test(file)), 'Invalid decorative asset path');
const artPaths = new Set(decorativeArt.map(file => 'ui-art/' + file));
for (const path of artPaths) {
  assert(lstatSync(new URL('assets/' + path, root)).isFile(), 'Missing decorative artwork: ' + path);
}
assert([...mediaLinks.keys(), ...visualLinks.keys()].every(path => !path.startsWith('assets/ui-art/')),
  'Decorative art used in a protected question or explanation');
const diskImages = readdirSync(new URL('assets/', root), {recursive: true})
  .map(path => path.split(String.fromCharCode(92)).join(String.fromCharCode(47)))
  .filter(path => !artPaths.has(path))
  .filter(path => /\.(png|jpe?g|webp|svg|avif|gif|ico|bmp|tiff?)$/i.test(path));
assert.equal(diskImages.length, checkedImages, 'Image inventory changed');
assert(diskImages.every(path => imagePaths.has('assets/' + path)), 'Unexpected image asset path');
console.log('PASS: ' + checkedImages + ' images, ' + permanentIds.size +
  ' MCQ fingerprints and IDs, media mappings, attribution and ' + subjects.length + ' subjects.');

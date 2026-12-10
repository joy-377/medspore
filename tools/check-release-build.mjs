// Validate the published inputs and rebuild the generated files without changing the checkout.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {existsSync,readdirSync,readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {subjects} from '../data/subjects/registry.js';
import {questionFingerprint} from './build-solved.mjs';
import {generatedSitemapUrls} from './sitemaps.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const read=file=>readFileSync(path.join(root,file),'utf8');
const frozen=existsSync(path.join(root,'tools/frozen-seo.json'));
const {accepted}=JSON.parse(read(frozen?'tools/practice-eligibility.json':'tools/solved-eligibility.json'));
const release=new Map(accepted.map(row=>[row.questionId,row]));
assert.equal(release.size,accepted.length);
const available=new Map();
const approvedAssets=new Set(accepted.flatMap(row=>row.approvedMedia));
const mediaFolders=['assets/question-images','assets/explanation-visuals','assets/images'];
const presentAssets=new Set(mediaFolders.flatMap(folder=>{
  const folderPath=path.join(root,folder);
  try{
    return readdirSync(folderPath,{recursive:true,withFileTypes:true}).filter(entry=>!entry.isDirectory()).map(entry=>{
      assert(entry.isFile(),'Unexpected asset entry: '+entry.name);
      return '/'+path.relative(root,path.join(entry.parentPath||entry.path,entry.name)).replaceAll(path.sep,'/');
    });
  }catch(error){
    if(error.code==='ENOENT')return [];
    throw error;
  }
}));
assert.deepEqual(presentAssets,approvedAssets,'Clinical media must match the release allowlist');
for(const subject of subjects){
  const {default:bank}=await import('../data/subjects/'+subject.id+'.js');
  assert.equal(bank.length,subject.sampleCount);
  assert.equal(bank.filter(q=>q.questionType==='image').length,subject.imageCount);
  for(const question of bank){
    const row=release.get(question.questionId);
    assert(!available.has(question.id)&&row?.questionSha256===questionFingerprint(question));
    available.set(question.id,question);
    release.delete(question.questionId);
  }
}
assert.equal(release.size,0);
for(const file of ['data/daily-sets.json','data/fixed-mocks.json']){
  for(const entry of Object.values(JSON.parse(read(file)))){
    const pack=JSON.parse(read(entry.file));
    assert.deepEqual(pack.map(q=>q.id),entry.ids);
    for(const question of pack)assert.deepEqual(available.get(question.id),question);
  }
}

if(frozen){
  for(const [file,digest] of Object.entries(JSON.parse(read('tools/frozen-seo.json')))){
    assert.equal(createHash('sha256').update(readFileSync(path.join(root,file))).digest('hex'),digest,file);
  }
  const tested=new Map(accepted.map(row=>[row.questionId,row.questionSha256]));
  const seo=JSON.parse(read('tools/solved-eligibility.json')).accepted;
  assert(seo.every(row=>tested.get(row.questionId)===row.questionSha256),'Solved content must remain available');
  for(const entry of accepted)for(const [asset,digest] of Object.entries(entry.approvedMediaSha256||{})){
    assert.equal(createHash('sha256').update(readFileSync(path.join(root,asset))).digest('hex'),digest,asset);
  }
  console.log(`Verified ${available.size} practice records and unchanged SEO for ${seo.length} solved records.`);
  process.exit(0);
}
const temporary=mkdtempSync(path.join(tmpdir(),'medspore-public-build-'));
try{
  execFileSync(process.execPath,[path.join(root,'tools/build-content.mjs'),'--output-dir',temporary],{stdio:'inherit'});
  const files=readdirSync(temporary,{recursive:true,withFileTypes:true}).filter(entry=>entry.isFile());
  for(const file of files){
    const generated=path.join(file.parentPath||file.path,file.name);
    const relative=path.relative(temporary,generated);
    assert(readFileSync(generated).equals(readFileSync(path.join(root,relative))), 'Generated file differs: '+relative);
  }
  const urls=generatedSitemapUrls(read);
  const solved=new Set(urls.map(url=>new URL(url).pathname).filter(route=>route.startsWith('/solved-mcqs/')));
  const stored=readdirSync(path.join(root,'solved-mcqs'),{recursive:true,withFileTypes:true})
    .filter(entry=>entry.isFile()).map(entry=>'/'+path.relative(root,entry.parentPath||entry.path).replaceAll(path.sep,'/')+'/');
  assert.equal(stored.length,solved.size);
  assert(stored.every(route=>solved.has(route)));
  console.log(`Verified ${available.size} released questions, ${urls.length} sitemap URLs and ${files.length} reproducible files.`);
}finally{
  rmSync(temporary,{recursive:true,force:true});
}

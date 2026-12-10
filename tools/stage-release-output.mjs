// Publish the rebuilt runtime to a directory that excludes build tools and repository files.
import assert from 'node:assert/strict';
import {cpSync,existsSync,mkdirSync,readdirSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));
const output=path.resolve(process.argv[2]||path.join(root,'.pages-output'));
assert(!existsSync(output),'Use a fresh output directory.');
const runtime=new Set([
  '404','about','articles','assets','contact','css','daily','daily-mcq','data','editorial-policy',
  'exam','flashcards','games','help','history','image-based-mcqs','image-credits','insights',
  'instructions','js','medical-disclaimer','mistakes','mock-tests','notes','practice',
  'privacy-policy','profile','pyq','qbank','question','result','review','saved','settings',
  'sitemaps','solved-mcqs','study-library','subjects','terms','tests','topics',
  '404.html','_headers','_redirects','about.html','ads.txt','contact.html','google00e8c6c6bd20a2d9.html',
  'index.html','manifest.webmanifest','offline.html','privacy-policy.html','robots.txt','sitemap.xml','sw.js','terms.html',
]);
mkdirSync(output);
for(const entry of readdirSync(root,{withFileTypes:true})){
  if(runtime.has(entry.name)){
    assert(!entry.isSymbolicLink());
    cpSync(path.join(root,entry.name),path.join(output,entry.name),{recursive:true,filter:file=>!path.basename(file).startsWith('.')});
  }
}

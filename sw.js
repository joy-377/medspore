/* MedSpore offline shell. Versioned network-first strategy prevents old MCQ modules from masking new questions. */
const VERSION='medspore-v28-public-mixed-e24d83ce6ebb';
const LEGACY='medspore-final-20261206-r1';
const PREVIOUS=[];
// Held articles and earlier safety revisions never fall back to a legacy response.
const revisedClinicalSlugs=new Set([
 '102-differentiating-the-types-of-shock-clinically',
 '107-antibiotic-stewardship-empirical-choices',
 '108-safe-prescribing-in-pregnancy-fda-categories',
 '109-top-5-dangerous-drug-drug-interactions',
 '501-cardiovascular-endocrine-drug-of-choice-doc',
 '502-infectious-diseases-neurological-drug-of-choice',
 '503-emergency-trauma-scores-gcs-wells-parkland',
 '901-stemi-localization-culprit-coronary-arteries',
 '902-acute-stroke-management-window-timelines',
 '912-malignant-hyperthermia-crisis-protocol-antidote',
 '917-postpartum-hemorrhage-pph-management-protocol',
 '919-neonatal-resuscitation-program-nrp-guidelines',
 'new-0002-acute-stroke-recognition-fast-mimics-and-time-critical-assessment',
 'new-0010-anaphylaxis-recognition-and-emergency-priorities',
 'new-0011-renal-dose-adjustment-drugs-egfr-and-safety-checks',
 'new-0050-antiepileptic-drug-profiles-and-important-contraindications',
 'new-0068-portal-systemic-anastomoses-sites-and-clinical-significance',
 'new-0081-anticholinergic-toxicity-recognition-and-management-principles',
 'new-0084-adverse-drug-reactions-type-a-and-type-b-patterns',
 'new-0086-mycobacterium-tuberculosis-diagnosis-and-drug-resistance',
 'new-0090-antibiotic-susceptibility-mic-breakpoints-and-interpretation',
 'new-0107-tia-recognition-and-secondary-stroke-prevention-principles',
 'new-0111-ectopic-pregnancy-presentation-and-diagnostic-approach',
 'new-0115-neonatal-jaundice-physiologic-versus-pathologic-features',
]);
const offlineStudyRoutes=new Set(['/qbank/','/practice/','/question/']);
async function cachedResponse(request){
 const path=new URL(request.url).pathname;
 const article=path.match(/^\/articles\/([^/]+)(?:\/index\.html|\/)?$/)?.[1]
   ||path.match(/^\/data\/articles\/([^/]+)\.json$/)?.[1];
 if(revisedClinicalSlugs.has(article))return caches.match(request,{cacheName:VERSION});
 for(const cacheName of [VERSION,...PREVIOUS]){
  const response=await caches.match(request,{cacheName});
  if(response)return response;
 }
 const downloaded=await caches.match(request);
 if(downloaded)return downloaded;
 if(request.mode==='navigate'&&offlineStudyRoutes.has(path))return caches.match(path);
}
const SHELL=['/','/css/base.css','/css/light-theme.css','/css/dark-theme.css','/css/layout.css','/css/components.css','/css/quiz.css','/css/responsive.css','/css/premium.css','/js/main.js','/js/components/home-hero.js','/js/components/study-metrics.js','/assets/ui-art/medical-study-small.webp','/assets/ui-art/medical-study.webp','/js/core/exam-rules.js','/js/data/articles.js','/js/features/subject-guide.js','/manifest.webmanifest','/assets/favicon.svg','/assets/icons/icon-192.png','/assets/icons/icon-512.png','/offline.html'];
self.addEventListener('install',event=>event.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keep=[VERSION,...PREVIOUS];
 const keys=await caches.keys();
 await Promise.all(keys.filter(key=>key.startsWith('medspore-')&&
   !keep.some(prefix=>key===prefix||key===prefix+'-images'||key.startsWith(prefix+'-subject-'))
 ).map(key=>caches.delete(key)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 const url=new URL(req.url);
 if(url.pathname==='/robots.txt'||url.pathname.endsWith('.xml')||url.pathname.startsWith('/solved-mcqs/'))return;
 const isData=url.pathname.startsWith('/data/')||url.pathname.startsWith('/js/')||url.pathname.startsWith('/css/')||url.pathname==='/manifest.webmanifest';
 if(req.mode==='navigate'||isData){event.respondWith(fetch(req,{cache:'no-cache'}).then(res=>{if(res.ok){const copy=res.clone();event.waitUntil(caches.open(VERSION).then(c=>c.put(req,copy)).catch(()=>{}))}return res}).catch(async()=>await cachedResponse(req)|| (req.mode==='navigate'?await caches.match('/offline.html'):new Response('Offline resource unavailable',{status:503}))));return}
 event.respondWith(cachedResponse(req).then(cached=>cached||fetch(req).then(res=>{if(res.ok&&['image','font'].includes(req.destination)){const copy=res.clone();caches.open(VERSION+'-images').then(async c=>{await c.put(req,copy);const keys=await c.keys();for(const key of keys.slice(0,Math.max(0,keys.length-180)))await c.delete(key)}).catch(()=>{})}return res})))
});
self.addEventListener('push',event=>{let payload={};try{payload=event.data?.json()||{}}catch{}const msg=payload.data||payload;event.waitUntil(self.registration.showNotification(msg.title||'MedSpore',{body:msg.body||'New learning update',icon:'/assets/icons/icon-192.png',badge:'/assets/icons/icon-192.png',data:{url:msg.url||'/'}}))});
self.addEventListener('notificationclick',event=>{event.notification.close();let path='/';try{const url=new URL(event.notification.data?.url||'/',self.location.origin);if(url.origin===self.location.origin)path=url.pathname+url.search}catch{}event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async clients=>{const match=clients.find(c=>c.url.startsWith(self.location.origin)&&'focus'in c);if(match){await match.focus();return match.navigate(path)}return self.clients.openWindow(path)}))});

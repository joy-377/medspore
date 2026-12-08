import {findQuestion,subjectQuestions,mixedOrder} from './data/bank.js';import {startPractice} from './features/practice.js';import {route,navigate,previousStudyRoute,restoreStudyScroll} from './core/router.js';import {getState,update,subscribe,toggleArray,studyStats} from './core/storage.js';import {esc,today,beginAnswerClock} from './core/helpers.js';import {icon} from './core/icons.js';import {renderChrome,pageHeader,closeMenu,toggleMenu,openModal,closeOverlay,toast,refreshUnread,trapOverlayFocus} from './components/layout.js';import {renderHome,hydrateHomeRecommendations} from './features/home.js';import {renderDaily,renderPractice,renderSharedQuestion,practiceAction,openDaily,openQuestionNote,saveQuestionNote,shareQuestion,shareQuestionStory} from './features/practice.js';import {renderTests,renderExam,renderResult,renderReview,renderInstructions,testAction,reviewAction,stopTimer,pauseTestForHome} from './features/tests.js';import {renderProfile,renderInsights,renderSettings,profileAction} from './features/profile.js';import {renderArticles,renderArticle,renderFlashcards,renderNotes,renderPyq,renderSubject,renderSaved,renderMistakes,renderHistory,subjectAction,articleAction,flashcardAction,noteAction,subsetAction,updateArticleSearch} from './features/library.js';import {installApp,confirmInstall} from './services/install.js';import {sound} from './services/sounds.js';import {showInbox,markRead,markAllRead,ensureInbox,addInbox,checkStudyReminder} from './services/notifications.js';import {initAuth,scheduleCloudSync,currentUser} from './services/auth.js';
let seq=0,booted=false;
const pathIsEntry=()=>location.pathname===entryPath;
const entryPath=location.pathname,entryTitle=document.title;
const publicPreview=document.querySelector('.ms-public-preview');
const entryDescription=document.querySelector('meta[name="description"]')?.content;
const entrySchema=document.querySelector('script[type="application/ld+json"]');
const publicViews=new Set(['home','subject','articles','article','notes','flashcards','pyq','help']);

function updatePageMetadata(where,view){
  const path=location.pathname;
  const heading=view.querySelector('h1')?.textContent;
  const indexable=publicViews.has(where.type)&&Boolean(heading);
  const exactPath=path==='/'?path:path.replace(/\/+$/,'')+'/';
  const missing=where.type==='notfound'||(!heading&&publicViews.has(where.type));
  const canonical='https://medspore.pages.dev'+(indexable?exactPath:missing?'/404/':`/${where.type}/`);
  const title=path===entryPath&&indexable?entryTitle:
    where.type==='subject'&&heading?`${heading} MCQs by Topic | MedSpore`:
    where.type==='article'&&heading?`${heading} | MedSpore`:`${titles[where.type]||'Learn'} | MedSpore`;
  const description=path===entryPath&&indexable?entryDescription:
    view.querySelector('.ms-hero p, .subject-study-guide p, .page-head .lead')?.textContent;
  document.title=title;
  if(entrySchema){
    if(path!==entryPath)entrySchema.remove();
    else if(!entrySchema.isConnected)document.head.append(entrySchema);
  }
  document.querySelector('link[rel="canonical"]')?.setAttribute('href',canonical);
  document.querySelector('meta[name="robots"]')?.setAttribute('content',indexable?'index,follow':'noindex,follow');
  document.querySelector('meta[property="og:title"]')?.setAttribute('content',title);
  document.querySelector('meta[property="og:url"]')?.setAttribute('content',canonical);
  document.querySelector('meta[property="og:type"]')?.setAttribute('content',where.type==='article'&&indexable?'article':'website');
  for(const selector of ['meta[name="description"]','meta[property="og:description"]'])
    document.querySelector(selector)?.setAttribute('content',description||'Medical learning and exam practice on MedSpore.');
}

function applyTheme(){const s=getState().settings;document.documentElement.dataset.theme=s.theme==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):s.theme;document.querySelector('meta[name="theme-color"]')?.setAttribute('content',document.documentElement.dataset.theme==='dark'?'#0c1423':'#f5f8ff')}
applyTheme();
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',applyTheme);
function openQuickSettings(){
  const preferences=getState().settings;
  openModal('Practice settings',`<div class="stack">
    <div class="segmented v26-theme-picks" role="group" aria-label="Appearance">${['Light','Dark','System'].map(label=>`
      <button type="button" data-action="session-theme" data-theme="${label.toLowerCase()}" aria-pressed="${preferences.theme===label.toLowerCase()}">${label}</button>`).join('')}</div>
    <button class="btn secondary" data-action="session-sound" aria-pressed="${preferences.sound}">${preferences.sound?'Sound on':'Sound off'}</button>
    ${route().type==='exam'?'<p class="muted">Your test clock continues while settings are open.</p>':''}
  </div>`);
}

function openProfileMenu(){
  const session=['exam','daily','practice','question','review'].includes(route().type);
  openModal('Profile and settings',`<div class="v26-menu-links">
    <a class="btn secondary" href="/profile/" data-go="/profile/">${icon('user')} My Profile</a>
    ${session?`<button class="btn secondary" data-global="quick-settings">${icon('settings')} Practice settings</button>`:
      `<a class="btn secondary" href="/settings/" data-go="/settings/">${icon('settings')} App settings</a>`}
    <button class="btn secondary" data-global="install">${icon('download')} Install MedSpore</button>
  </div>`);
}

function refreshGuestReminder(){
  const region=document.getElementById('guest-sync-reminder');
  if(!region)return;
  const days=new Set(getState().answers.map(answer=>answer.date).filter(Boolean));
  let last=0;
  try{last=Number(localStorage.getItem('medspore-sync-reminder'))||0}catch{}
  if(currentUser()||days.size<3||last&&Date.now()-last<7*86400000){region.replaceChildren();return}
  if(region.firstChild)return;
  region.innerHTML=`<aside class="card v26-sync-reminder"><div><h2>Keep your learning progress safe</h2>
    <p>Sign in with Google to sync account progress across devices. Guest progress stays in this browser unless you copy it to your account.</p></div>
    <button class="btn primary" data-action="sign-google">Sign in with Google</button>
    <button class="btn secondary" data-action="dismiss-sync-reminder">Not now</button></aside>`;
}
function help(){return `${pageHeader('Support & trust','Help & FAQ','Find quick answers and report problems with a question or the app.')}<div class="stack reading"><div class="card"><h3>How do I install MedSpore?</h3><p>Choose Install MedSpore in the sidebar, bottom navigation or homepage. A supported browser will offer an install prompt or instructions.</p><button class="btn small secondary" data-global="install">Installation help</button></div><div class="card"><h3>Do I need to sign in?</h3><p>No. Local guest practice works without an account. Google and email sign-in can synchronize data once Firebase is configured and security rules are deployed.</p></div><div class="card"><h3>How do I start a full INI-CET mock?</h3><p>Open Test Series, choose INI-CET Full Grand Mock, select one of ten fixed tests, and read the instructions before beginning.</p></div><div class="card"><h3>Are the MCQs official PYQs?</h3><p>No. The starter bank contains transformed legacy practice questions, not verified official NEET PG or INI-CET previous-year papers.</p></div><div class="card"><h3>How do I report a mistake?</h3><p>Send the question ID, subject, suspected issue and a trusted source. Do not include confidential medical or patient information.</p><a class="btn secondary" href="mailto:injoy3707@gmail.com?subject=MedSpore%20question%20correction">${icon('mail')} Email support</a></div><div class="card"><h3>Does MedSpore send push notifications automatically?</h3><p>The inbox and optional device registration are included. Scheduled push sending needs a separately configured secure backend; it is not active by default.</p></div><div class="card"><h3>Privacy and legal</h3><div class="flex-wrap"><a class="btn secondary small" href="/privacy-policy.html">Privacy policy</a><a class="btn secondary small" href="/terms.html">Terms</a><a class="btn secondary small" href="/about.html">About us</a><a class="btn secondary small" href="/contact.html">Contact</a></div></div></div>`}
const titles={home:'Home',daily:'Daily Dose',practice:'Practice',instructions:'Test Instructions',question:'Shared MCQ',qbank:'Custom QBank',tests:'Test Series',exam:'Mock Examination',result:'Mock Result',review:'Review',insights:'My Insights',profile:'My Profile',saved:'Saved Library',mistakes:'Mistake Vault',history:'Test History',articles:'Medical Articles',article:'Medical Article',flashcards:'Flashcards & Mnemonics',notes:'Study Notes',settings:'Settings',subject:'Subject Practice',pyq:'PYQ Collections',help:'Help & FAQ'};
async function render(){const request=++seq,where=route();beginAnswerClock(null);closeOverlay(false);closeMenu();if(where.type!=='exam'){if(getState().activeTest&&!getState().activeTest.paused)pauseTestForHome();else stopTimer()}renderChrome();const view=document.getElementById('view');view.setAttribute('aria-busy','true');if(!booted&&pathIsEntry()&&publicPreview?.querySelector('h1'))view.replaceChildren(...publicPreview.childNodes);else view.innerHTML='<div class="card" role="status"><span class="loader"></span> Loading your study space…</div>';let html='';try{switch(where.type){case'home':html=renderHome();break;case'daily':html=await renderDaily();break;case'practice':html=await renderPractice();break;case'instructions':html=renderInstructions();break;case'question':html=await renderSharedQuestion(where.id);break;case'qbank':html=await renderQBank();break;case'tests':html=await renderTests();break;case'exam':html=await renderExam();break;case'result':html=renderResult(where.id);break;case'review':html=await renderReview(where.id);break;case'insights':html=renderInsights();break;case'profile':html=renderProfile();break;case'saved':html=await renderSaved();break;case'mistakes':html=await renderMistakes();break;case'history':html=renderHistory();break;case'articles':html=await renderArticles();break;case'article':html=await renderArticle(where.slug);break;case'flashcards':html=await renderFlashcards();break;case'notes':html=await renderNotes();break;case'settings':html=renderSettings();break;case'subject':html=await renderSubject(where.slug);break;case'pyq':html=await renderPyq();break;case'help':html=help();break;default:html=`${pageHeader('Page not found','404 — Wrong turn','This location does not exist.')}<button class="btn primary" data-go="/">Back to Home</button>`}
 if(request!==seq)return;view.innerHTML=html;const back=previousStudyRoute(),backLink=document.querySelector('.v25-back');backLink.parentElement.hidden=!back||where.type==='home'||where.type==='review'&&back.startsWith('/result/');if(back)backLink.href=back;if(where.type==='home'){hydrateHomeRecommendations(view).catch(error=>console.warn('Home recommendations unavailable',error));refreshGuestReminder()}if(where.type==='qbank')import('./features/qbank.js').then(module=>module.applyQBankChecks(view));updatePageMetadata(where,view);
 if(where.type==='insights'){
   const focus=new URLSearchParams(location.search).get('focus');
   const target={activity:'ms-activity',mastery:'ms-mastery',speed:'ms-speed'}[focus];
   if(target)requestAnimationFrame(()=>document.getElementById(target)?.scrollIntoView({block:'start',behavior:'auto'}));
 }if(!restoreStudyScroll()&&location.hash){const target=document.getElementById(location.hash.slice(1));target?.scrollIntoView()}document.querySelectorAll('.side-link[data-go],.bottom-nav [data-go]').forEach(link=>{const current=link.getAttribute('data-go')===location.pathname;link.classList.toggle('active',current);if(current)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current')});refreshUnread();if(!booted){booted=true;if(location.search.includes('install=1')){history.replaceState({},'',location.pathname);installApp()}}}
 catch(e){console.error('MedSpore render error',e);if(request===seq)view.innerHTML=`<div class="card"><h2>We couldn't load this page.</h2><p class="muted">Please check your connection and try again. Your saved local progress is not affected.</p><button class="btn primary" data-action="refresh-page">Try again</button></div>`}finally{if(request===seq)view.removeAttribute('aria-busy')}}
async function renderQBank(){const all=await import('./features/qbank.js');return all.renderQBank()}
async function onAction(action,el){
if(action==='dismiss-sync-reminder'){try{localStorage.setItem('medspore-sync-reminder',String(Date.now()))}catch{}refreshGuestReminder();return}
if(action==='session-theme'){update(s=>s.settings.theme=el.dataset.theme);applyTheme();for(const button of document.querySelectorAll('[data-action="session-theme"]'))button.setAttribute('aria-pressed',String(button===el));return}
if(action==='session-sound'){update(s=>s.settings.sound=!s.settings.sound);el.setAttribute('aria-pressed',String(getState().settings.sound));el.textContent=getState().settings.sound?'Sound on':'Sound off';return}
if(action==='share-choices'){if(el.dataset.media==='true'){openModal('Share this MCQ','<p>Sharing is on hold for image questions pending rights and privacy review.</p>');return}const id=esc(el.dataset.id);openModal('Share this MCQ','<p>Share the question link or save a portrait card. The answer is not included.</p>',`<button class="btn primary" data-action="share-question" data-id="${id}">Share Question Link</button><button class="btn secondary" data-action="share-story-question" data-id="${id}">Share as Story / Image</button>`);return}if(action==='speed-info'){openModal('Average Speed','<p>Average time per recorded timed answer. Daily Dose and answers without a valid duration are excluded. New timings count foreground intervals of up to five minutes. Questions Solved counts distinct questions; Daily Goal counts attempts.</p>');return}if(action==='image-zoom'){const src=el.dataset.src;if(!/^\/assets\/[a-z\d/_-]+\.(png|jpe?g|webp|svg|gif)$/i.test(src||''))return;openModal('Medical figure',`<div class="ms-zoom-scroll"><img src="${esc(src)}" alt="Enlarged medical figure"></div>`,`<a class="btn secondary" href="${esc(src)}" target="_blank" rel="noopener">Open full image</a><button class="btn primary" data-global="close-overlay">Close</button>`);return}if(action==='related-question'){const q=await findQuestion(el.dataset.id);if(!q)return;const pool=(await subjectQuestions(q.subjectId)).filter(x=>x.id!==q.id&&x.topicId===q.topicId&&(x.practiceSubtopicId===q.practiceSubtopicId||!q.practiceSubtopicId));const qs=mixedOrder(pool).slice(0,20);if(!qs.length){toast('No additional questions for this concept.');return}startPractice(qs,'subtopic',{title:q.chapter+' · Related Practice',key:'related:'+q.id});return}if(action==='daily-today'){await openDaily();return}if(action==='save-question'){const s=toggleArray('savedQuestions',el.dataset.id);toast(s?'Question saved to your library.':'Question removed from saved library.','success');el.innerHTML=`${icon('bookmark')} ${s?'Saved':'Save MCQ'}`;return}if(action==='share-question'){await shareQuestion(el.dataset.id);return}if(action==='share-story-question'){await shareQuestionStory(el.dataset.id);return}if(action==='note-question'){openQuestionNote(el.dataset.id);return}if(action==='save-note'){saveQuestionNote(el.dataset.id);closeOverlay();return}if(action==='read-all'){markAllRead();showInbox();return}if(action==='refresh-page'){render();return}if(await practiceAction(action,el))return;if(await testAction(action,el))return;if(await reviewAction(action,el))return;if(await subjectAction(action,el))return;if(await articleAction(action,el))return;if(await flashcardAction(action,el))return;if(await noteAction(action,el))return;if(await subsetAction(action,el))return;if(await profileAction(action,el)){if(['save-profile','confirm-reset'].includes(action))render();return}if(action.startsWith('qbank-')){const bank=await import('./features/qbank.js');if(await bank.qbankAction(action,el))return}console.warn('Unhandled UI action:',action)}
async function onGlobal(action){if(action==='navigate-back'){if(location.pathname==='/exam/'){document.querySelector('[data-action="leave-exam"]')?.click();return}history.back();return}if(action==='close-menu'){closeMenu();return}if(action==='menu'){toggleMenu();return}if(action==='close-overlay'){closeOverlay();return}if(action==='install'){installApp();return}if(action==='install-confirm'){await confirmInstall();return}if(action==='notifications'){showInbox();return}if(action==='theme-toggle'){update(s=>s.settings.theme=document.documentElement.dataset.theme==='dark'?'light':'dark');applyTheme();toast(`Switched to ${getState().settings.theme} theme.`);render();return}if(action==='sound-toggle'){update(s=>s.settings.sound=!s.settings.sound);sound('click');toast(getState().settings.sound?'Sounds on':'Sounds off');render();return}if(action==='quick-settings'){openQuickSettings();return}if(action==='profile-menu'){openProfileMenu();return}if(action==='search-site'){const feature=await import('./features/site-search.js');await feature.openSiteSearch();return}if(action==='share-site'){const url=location.origin+'/';try{if(navigator.share)await navigator.share({title:'MedSpore',text:'Medical MCQ practice, revision and notes',url});else{await navigator.clipboard.writeText(url);toast('MedSpore website link copied.')}}catch(e){if(e.name!=='AbortError')toast('Unable to share.','error')}return}}
document.addEventListener('click',async e=>{if(e.target.matches('[data-overlay="true"]')){closeOverlay();return}const link=e.target.closest('[data-go],[data-global],[data-action],[data-inbox-id]');if(!link)return;if(link.matches('a[href]')&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return;if(link.matches('a[data-action]'))e.preventDefault();if(link.dataset.go!==undefined){e.preventDefault();const path=link.dataset.go;if(path==='#install')await onGlobal('install');else {sound('nav');navigate(path)}return}if(link.dataset.inboxId){markRead(link.dataset.inboxId);const entry=getState().inbox.find(x=>x.id===link.dataset.inboxId);if(entry)navigate(entry.url);return}if(link.dataset.global){e.preventDefault();await onGlobal(link.dataset.global);return}if(link.dataset.action){if(link.matches('input[type=checkbox]'))return;e.preventDefault();try{await onAction(link.dataset.action,link)}catch(err){console.error('Action failed:',err);toast('This action could not be completed. Please retry.','error')}}});
document.addEventListener('input',e=>{if(['qbank-manualCount','qbank-correct','qbank-deduction'].includes(e.target.id)){import('./features/qbank.js').then(x=>x.qbankControlChanged(e.target))}if(e.target.id==='article-search')updateArticleSearch(e.target.value);if(e.target.id==='qbank-search'){import('./features/qbank.js').then(x=>x.updateQBankSearch(e.target.value))}});
document.addEventListener('change',e=>{if(e.target.id.startsWith('qbank-')||e.target.matches('[data-qbank-level]')){import('./features/qbank.js').then(x=>x.qbankControlChanged(e.target))}if(e.target.matches('input[type=checkbox][data-action]'))onAction(e.target.dataset.action,e.target).catch(err=>{console.error(err);toast('Unable to update this preference.','error')})});
// Deliberate horizontal swipes only; never hijack vertical scroll, text selection, tables or buttons.
let articleTouch=null;
document.addEventListener('touchstart',e=>{articleTouch=null;if(route().type!=='article'||e.touches.length!==1||!e.target.closest('.ms-reading'))return;
 if(e.target.closest('a,button,input,textarea,select,details,table,pre,[role=button]'))return;
 articleTouch={x:e.touches[0].clientX,y:e.touches[0].clientY,at:Date.now()};},{passive:true});
document.addEventListener('touchend',e=>{if(!articleTouch||route().type!=='article'||e.changedTouches.length!==1)return;
 const dx=e.changedTouches[0].clientX-articleTouch.x,dy=e.changedTouches[0].clientY-articleTouch.y;articleTouch=null;
 if(Math.abs(dx)<105||Math.abs(dx)<Math.abs(dy)*2||Math.abs(dy)>65||window.getSelection()?.toString())return;
 const edge=document.querySelector(dx>0?'.ms-edge-prev':'.ms-edge-next');if(edge?.getAttribute('href'))navigate(edge.getAttribute('href'));},{passive:true});
document.addEventListener('click',event=>{
  for(const group of document.querySelectorAll('.v26-top-group[open]'))if(!group.contains(event.target))group.open=false;
});
document.addEventListener('keydown',e=>{trapOverlayFocus(e);if(e.key==='Escape'){
  const group=document.activeElement?.closest('.v26-top-group[open]');
  if(group){group.open=false;group.querySelector('summary').focus()}
  closeOverlay();closeMenu()
}});
window.addEventListener('medspore-dismiss-dialog',()=>closeOverlay(false));
window.addEventListener('medspore-route',render);window.addEventListener('medspore-settings',()=>{applyTheme();render()});window.addEventListener('medspore-auth',()=>{if(['settings','profile'].includes(route().type))render();else if(route().type==='home')refreshGuestReminder()});window.addEventListener('medspore-storage-error',()=>toast('Device storage full. Export or clear older data.','error'));
subscribe(()=>{scheduleCloudSync();refreshUnread()});
async function bootstrap(){render();ensureInbox();initAuth();if('serviceWorker'in navigator&&(location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1'))navigator.serviceWorker.register('/sw.js').catch(e=>console.warn('Service worker:',e));checkStudyReminder()}
bootstrap();

document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkStudyReminder()});
window.addEventListener('pagehide',()=>{import('./core/storage.js').then(x=>x.flush())});

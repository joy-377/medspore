import {icon} from '../core/icons.js';import {esc} from '../core/helpers.js';import {getState,studyStats} from '../core/storage.js';import {beginTransient,closeTransient} from '../core/router.js';
let overlayTrigger=null;
const menu=[['LEARN','home','Home','/'],['LEARN','zap','Daily Dose','/daily/'],['LEARN','book','Custom Question Bank','/qbank/'],['LEARN','target','Test Series','/tests/'],['LEARN','chart','Insights','/insights/'],['YOUR LIBRARY','user','My Profile','/profile/'],['YOUR LIBRARY','bookmark','Saved Library','/saved/'],['YOUR LIBRARY','refresh','Mistake Vault','/mistakes/'],['YOUR LIBRARY','clock','Test History','/history/'],['EXPLORE','book','Medical Articles','/articles/'],['EXPLORE','layers','Flashcards & Mnemonics','/flashcards/'],['EXPLORE','notebook','Study Notes','/notes/'],['EXPLORE','calendar','PYQ Collections','/pyq/'],['PREFERENCES','settings','App Settings','/settings/'],['PREFERENCES','info','Help & FAQ','/help/']];
const bottom=[['home','Home','/'],['zap','Daily','/daily/'],['book','Custom','/qbank/'],['target','Tests','/tests/'],['chart','Insights','/insights/']];
function topGroup(symbol,label,links,current){
  return `<details class="v26-top-group" ${current?'data-current="true"':''}><summary>${icon(symbol)} ${label} ${icon('chevron')}</summary>
    <div class="v26-nav-panel">${links.map(([label,href])=>`<a href="${href}" data-go="${href}">${label}</a>`).join('')}</div></details>`;
}

function topNavigation(){
  return `<nav class="v26-desktop-nav" aria-label="Main navigation">
    <a href="/" data-go="/" ${pathname('/')?'aria-current="page"':''}>${icon('home')} Home</a>
    ${topGroup('grid','Subjects',[['All Subjects','/#subjects'],['Image MCQs','/qbank/?type=image']],location.pathname.startsWith('/subjects/'))}
    ${topGroup('target','Practice',[['Daily Dose','/daily/'],['Custom Question Bank','/qbank/'],['Saved Library','/saved/'],['Mistake Vault','/mistakes/']],['/daily/','/practice/','/qbank/','/saved/','/mistakes/'].some(pathname))}
    <a href="/articles/" data-go="/articles/" ${location.pathname.startsWith('/articles/')?'aria-current="page"':''}>${icon('book')} Articles</a>
    <a href="/tests/" data-go="/tests/" ${pathname('/tests/')?'aria-current="page"':''}>${icon('flag')} Tests</a>
    ${topGroup('layers','More',[['My Insights','/insights/'],['Study Notes','/notes/'],['Flashcards','/flashcards/'],['Help','/help/']])}
  </nav>`;
}
const pathname=path=>(location.pathname.replace(/\/+$/,'')||'/')===(path.replace(/\/+$/,'')||'/');
export function avatar(){const u=getState().profile;return u.photo?`<span class="avatar"><img src="${esc(u.photo)}" alt="User avatar"/></span>`:`<span class="avatar">${esc((u.name||'M').trim()[0]?.toUpperCase()||'M')}</span>`}
export function renderChrome(){const s=getState(),st=studyStats();document.getElementById('app-shell').innerHTML=`<div class="sidebar-scrim" data-global="close-menu"></div><aside class="app-sidebar" id="sidebar" aria-label="Main navigation" inert><button class="icon-btn v24-menu-close" data-global="close-menu" aria-label="Close menu">${icon('x')}</button><a href="/" class="brand" data-go="/"><img src="/assets/favicon.svg" alt="" width="35" height="35"><span>MedSpore<small>Learn · Practise · Grow</small></span></a><button class="side-user" data-go="/profile/" style="width:calc(100% - 24px);color:var(--text)">${avatar()}<span style="text-align:left;min-width:0"><strong class="tiny" style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(s.profile.name)}</strong><small>Level ${Math.max(1,Math.floor(st.solved/75)+1)} · ${st.streak} day streak</small></span>${icon('chevron')}</button><nav class="side-scroll">${menu.map((m,i)=>`${i===0||m[0]!==menu[i-1][0]?`<p class="side-group">${esc(m[0])}</p>`:''}<button title="${esc(m[2])}" class="side-link ${pathname(m[3])?'active':''}" data-go="${m[3]}">${icon(m[1])}<span>${esc(m[2])}</span></button>`).join('')}<button class="side-link" data-global="theme-toggle">${icon('moon')}<span>Light / Dark toggle</span></button><button class="side-link" data-global="sound-toggle">${icon(s.settings.sound?'volume':'volumeoff')}<span>Sound ${s.settings.sound?'On':'Off'}</span></button><button class="side-link" data-global="install">${icon('download')}<span>Install MedSpore</span></button><button class="side-link" data-global="share-site">${icon('share')}<span>Share website</span></button><button class="side-link" data-go="/help/">${icon('alert')}<span>Report a mistake</span></button></nav><div class="side-footer">MedSpore · Free medical study<br/><span>Built for curious medicos</span></div></aside><div class="app-main"><header class="app-topbar"><button class="icon-btn mobile-menu" aria-label="Open menu" aria-controls="sidebar" aria-expanded="false" data-global="menu">${icon('menu')}</button><a data-go="/" class="top-title" href="/"><img src="/assets/favicon.svg" alt="" width="36" height="36"><span>Med<span class="v26-brand-accent">Spore</span><small>MBBS MCQ Hub</small></span></a>${topNavigation()}<nav class="bottom-nav" aria-label="Quick navigation">${bottom.map(x=>`<a href="${x[2]}" data-go="${x[2]}" class="${pathname(x[2])?'active':''}">${icon(x[0])}<span>${x[1]}</span></a>`).join('')}</nav><div class="top-actions"><button class="icon-btn" data-global="search-site" title="Search" aria-label="Search MedSpore">${icon('search')}</button><button class="icon-btn" data-global="notifications" title="Notifications" aria-label="Notifications" style="position:relative">${icon('bell')}<span id="unread-marker"></span></button><button class="icon-btn" data-global="profile-menu" title="My profile" aria-label="Profile and settings">${avatar()}</button></div></header><div class="page-container v25-route-tools" hidden><a class="btn secondary small v25-back" href="/" data-global="navigate-back">${icon('back')} Back</a></div><main id="view" class="page-container" tabindex="-1"><div class="empty"><div class="loader"></div>Loading MedSpore…</div></main><footer class="site-footer">Medical learning content is educational, not patient-specific advice.<nav aria-label="Site information" style="margin-top:7px"><a href="/about.html">About</a><a href="/privacy-policy.html">Privacy</a><a href="/terms.html">Terms</a><a href="/contact.html">Contact</a> <a href="/editorial-policy/">Editorial policy</a> <a href="/medical-disclaimer/">Medical Disclaimer</a> <a href="/image-credits/">Image Credits</a><a href="/image-based-mcqs/">Image-based MCQs</a><a href="/mock-tests/neet-pg/">NEET PG</a><a href="/mock-tests/ini-cet/">INI-CET</a></nav>© ${new Date().getFullYear()} MedSpore</footer></div><div class="toast-stack" id="toasts" aria-live="polite"></div><div id="overlay-root"></div>`;refreshUnread()}
export function refreshUnread(){const x=document.getElementById('unread-marker');if(!x)return;const n=getState().inbox.filter(e=>!e.read).length;x.innerHTML=n?`<span class="notification-dot" aria-label="${n} unread notifications"></span>`:''}
export function openModal(title,body,footer=''){const trigger=overlayTrigger||document.activeElement;closeOverlay(false);overlayTrigger=trigger;const root=document.getElementById('overlay-root');root.innerHTML=`<div class="modal-backdrop" data-overlay="true"><section role="dialog" aria-modal="true" aria-label="${esc(title)}" class="modal"><div class="modal-head"><h2>${esc(title)}</h2><button class="icon-btn" data-global="close-overlay" aria-label="Close">${icon('x')}</button></div>${body}${footer?`<div class="divider"></div><div class="flex-wrap">${footer}</div>`:''}</section></div>`;focusOverlay()}
export function openDrawer(title,body){const trigger=overlayTrigger||document.activeElement;closeOverlay(false);overlayTrigger=trigger;document.getElementById('overlay-root').innerHTML=`<div class="drawer-backdrop" data-overlay="true"></div><aside class="notification-drawer" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="spaced"><h2>${esc(title)}</h2><button class="icon-btn" data-global="close-overlay" aria-label="Close">${icon('x')}</button></div><div class="divider"></div>${body}</aside>`;focusOverlay()}
function focusOverlay(){
  beginTransient();
  const root=document.getElementById('overlay-root');
  document.querySelector('.app-main')?.setAttribute('inert','');
  root.querySelector('[data-global="close-overlay"]')?.focus();
}
export function trapOverlayFocus(event){
  if(event.key!=='Tab')return;
  const dialog=document.querySelector('#overlay-root [role="dialog"]')||document.querySelector('#sidebar.is-open');
  if(!dialog)return;
  const items=[...dialog.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),textarea,select,summary')]
    .filter(item=>item.getClientRects().length);
  const first=items[0],last=items.at(-1);
  if(event.shiftKey&&(document.activeElement===first||!dialog.contains(document.activeElement))){event.preventDefault();last?.focus()}
  else if(!event.shiftKey&&(document.activeElement===last||!dialog.contains(document.activeElement))){event.preventDefault();first?.focus()}
}
export function closeOverlay(historyAware=true){
  const root=document.getElementById('overlay-root');
  if(root?.firstChild){root.replaceChildren();if(historyAware)closeTransient();}
  if(!document.querySelector('#sidebar.is-open'))document.querySelector('.app-main')?.removeAttribute('inert');
  if(overlayTrigger?.isConnected)overlayTrigger.focus({preventScroll:true});
  overlayTrigger=null;
}
export function closeMenu(){
  const sidebar=document.getElementById('sidebar');
  const trigger=document.querySelector('.mobile-menu');
  if(sidebar?.classList.contains('is-open')){
    document.querySelector('.app-main')?.removeAttribute('inert');
    if(sidebar.contains(document.activeElement))trigger?.focus({preventScroll:true});
  }
  sidebar?.classList.remove('is-open');
  sidebar?.setAttribute('inert','');
  trigger?.setAttribute('aria-expanded','false');
  document.querySelector('.sidebar-scrim')?.classList.remove('is-open');
}
export function toggleMenu(){
  const sidebar=document.getElementById('sidebar');
  if(sidebar?.classList.contains('is-open')){closeMenu();return}
  sidebar?.removeAttribute('inert');
  sidebar?.classList.add('is-open');
  document.querySelector('.mobile-menu')?.setAttribute('aria-expanded','true');
  document.querySelector('.sidebar-scrim')?.classList.add('is-open');
  document.querySelector('.app-main')?.setAttribute('inert','');
  requestAnimationFrame(()=>{
    if(sidebar?.classList.contains('is-open'))sidebar.querySelector('.v24-menu-close')?.focus();
  });
}
export function toast(message,kind='info'){let el=document.getElementById('toasts');if(!el){console.log(message);return}const item=document.createElement('div');item.className='toast';item.style.borderLeftColor=kind==='error'?'var(--danger)':kind==='success'?'var(--success)':'var(--primary)';item.textContent=message;el.appendChild(item);setTimeout(()=>item.remove(),4500)}
export function pageHeader(kicker,title,description,actions=''){return `<div class="page-head"><div>${kicker?`<div class="eyebrow">${esc(kicker)}</div>`:''}<h1>${esc(title)}</h1>${description?`<p class="lead">${esc(description)}</p>`:''}</div>${actions}</div>`}
export function emptyState(heading,text,button=''){return `<div class="empty">${icon('book')}<h3>${esc(heading)}</h3><p>${esc(text)}</p>${button}</div>`}
export function statCard(iconName,label,value,note=''){return `<div class="stat"><div class="stat-icon">${icon(iconName)}</div><div class="stat-value">${esc(value)}</div><div class="stat-label">${esc(label)}</div>${note?`<p class="muted tiny" style="margin-top:5px">${esc(note)}</p>`:''}</div>`}

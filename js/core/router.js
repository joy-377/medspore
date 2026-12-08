export function route(){let path=decodeURIComponent(location.pathname).replace(/\/+$/,'')||'/';if(path==='/')return {type:'home'};const a=path.split('/').filter(Boolean);if(a[0]==='subjects'&&a[1])return {type:'subject',slug:a[1]};if(a[0]==='articles'&&a[1])return {type:'article',slug:a[1]};if(a[0]==='share'&&a[1]==='mcq'&&a[2])return {type:'question',id:a[2]};if(a[0]==='question')return {type:'question',id:new URLSearchParams(location.search).get('id')};if(a[0]==='exam')return {type:'exam'};if(a[0]==='result')return {type:'result',id:new URLSearchParams(location.search).get('id')};if(a[0]==='review')return {type:'review',id:new URLSearchParams(location.search).get('id')};if(a[0]==='practice')return {type:'practice'};if(a[0]==='instructions')return {type:'instructions'};const valid=['daily','qbank','tests','insights','profile','saved','mistakes','history','articles','flashcards','notes','settings','pyq','help'];return {type:valid.includes(a[0])?a[0]:'notfound'}}
let restorePosition = null;
if (globalThis.history && 'scrollRestoration' in history) history.scrollRestoration = 'manual';

export function previousStudyRoute(){
  const previous=history.state?.medsporePrevious;
  return typeof previous==='string'&&/^\/(?![\/])/u.test(previous)?previous:null;
}

export function navigate(path){
  const url=new URL(path,location.href);
  if(url.origin!==location.origin)return;
  restorePosition=null;
  if(url.href!==location.href){
    const previous=location.pathname+location.search+location.hash;
    history.replaceState({...history.state,medsporeScroll:window.scrollY},'');
    history.pushState({medsporePrevious:previous},'',url.pathname+url.search+url.hash);
    window.scrollTo({top:0,behavior:'instant'});
  }
  window.dispatchEvent(new Event('medspore-route'));
}

export function restoreStudyScroll(){
  if(restorePosition===null)return false;
  window.scrollTo({top:restorePosition,behavior:'instant'});
  restorePosition=null;
  return true;
}
export function activeRoute(type){const map={home:'/',daily:'/daily/',qbank:'/qbank/',tests:'/tests/',insights:'/insights/',profile:'/profile/',saved:'/saved/',mistakes:'/mistakes/',history:'/history/',articles:'/articles/',flashcards:'/flashcards/',notes:'/notes/',pyq:'/pyq/',settings:'/settings/'};return map[type]||'/'}
window.addEventListener('popstate',event=>{
  restorePosition=event.state?.medsporeScroll ?? 0;
  window.dispatchEvent(new Event('medspore-route'));
});

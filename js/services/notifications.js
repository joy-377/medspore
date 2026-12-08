import {esc,today,dateOffset} from '../core/helpers.js';import {getState,update} from '../core/storage.js';import {openDrawer,toast,refreshUnread} from '../components/layout.js';import {icon} from '../core/icons.js';import {currentUser,getSDK,firebaseConfig} from './auth.js';
export function ensureInbox(){const id=`daily-${today()}`;if(!getState().inbox.some(e=>e.id===id))update(s=>{s.inbox.unshift({id,title:"Today's Daily Dose is ready",body:'A short clinical practice session is waiting for you.',url:'/daily/',read:false,date:today()});s.inbox=s.inbox.slice(0,80)});refreshUnread()}
export function showInbox(){ensureInbox();const n=getState().inbox;openDrawer('Notifications',`<div class="spaced" style="margin-bottom:12px"><span class="muted tiny">Updates collected here, even if device push is off.</span><button class="btn small secondary" data-action="read-all">Mark all read</button></div><div class="stack">${n.length?n.map(x=>`<button class="card flat" style="text-align:left;${x.read?'opacity:.68;':'border-left:3px solid var(--primary);'}" data-inbox-id="${esc(x.id)}"><strong>${esc(x.title)}</strong><p class="muted tiny">${esc(x.body)}</p><span class="muted micro">${esc(x.date)}</span></button>`).join(''):'<p class="muted">No notifications yet.</p>'}</div><div class="divider"></div><button data-go="/settings/#notification-preferences" class="btn secondary full">${icon('settings')} Notification preferences</button>`)}
export function markRead(id){update(s=>{const n=s.inbox.find(x=>x.id===id);if(n)n.read=true});refreshUnread()}
export function markAllRead(){update(s=>s.inbox.forEach(n=>n.read=true));refreshUnread()}
export async function enablePush(){if(typeof Notification==='undefined'||!('serviceWorker'in navigator)){toast('Push notifications are not supported in this browser.','error');return}const user=currentUser();if(!user){toast('Sign in to enable synced device push.','error');return}if(Notification.permission==='denied'){toast('Device notifications are blocked. Change this site’s permissions in your browser.');return}try{const permission=Notification.permission==='granted'?'granted':await Notification.requestPermission();if(permission!=='granted'){toast('Device notifications remain off. In-app inbox still works.');return}const reg=await navigator.serviceWorker.ready;const sdk=await getSDK();const messaging=await import('https://www.gstatic.com/firebasejs/13.4.0/firebase-messaging.js');if(!(await messaging.isSupported())){toast('Firebase push is unsupported on this browser.');return}const instance=messaging.getMessaging(sdk.app);const key='BI3doAvNFJao7Wh8y0fmFxOYsePoL48J57MMe53M8OjUCztny5xNg5jZwIGNJkD4RipZumEi8QUwDb-AQQXX6mA';const token=await messaging.getToken(instance,{vapidKey:key,serviceWorkerRegistration:reg});if(!token)throw new Error('No device token returned');const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token));const id=Array.from(new Uint8Array(bytes)).slice(0,16).map(b=>b.toString(16).padStart(2,'0')).join('');if(currentUser()?.uid!==user.uid){toast('Your account changed. Sign in again to register this device.');return}await sdk.dbAPI.setDoc(sdk.dbAPI.doc(sdk.db,'users',user.uid,'devices',id),{token,platform:navigator.userAgent.slice(0,180),enabled:true,updatedAt:sdk.dbAPI.serverTimestamp()},{merge:true});toast('Device push registered. Future sends require a configured secure sender.','success')}catch(e){console.warn(e);toast('Could not register push: '+e.message,'error')}}
export function addInbox(title,body,url='/'){update(s=>{s.inbox.unshift({id:`evt-${Date.now()}`,title,body,url,read:false,date:today()});s.inbox=s.inbox.slice(0,80)});refreshUnread()}

// These reminders are evaluated while the site is open. The device registration
// flow can support a future server sender, which must enforce the same daily cap.
export function checkStudyReminder(){
  const date=today(), state=getState(), id=`reminder-${date}`;
  if(state.inbox.some(item=>item.id===id)||state.activeTest&&!state.activeTest.paused)return;
  const dailyAnswered=new Set(state.answers.filter(a=>a.mode==='daily'&&a.sessionDate===date).map(a=>a.id));
  if(dailyAnswered.size>=10)return;
  const time=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'});
  const latest=Object.keys(state.activity).filter(day=>state.activity[day]>0).sort().at(-1);
  const daily=state.settings.reminders&&time>=state.settings.reminderTime;
  const inactive=state.settings.inactivityReminder&&latest&&latest<=dateOffset(-3);
  if(!daily&&!inactive)return;
  update(s=>{s.inbox.unshift({id,date,read:false,url:'/daily/',
    title:daily?'Your Daily Dose reminder':'Ready to return to practice?',
    body:daily?'Open your Daily Dose when you have time to study.':'A short practice set can help you pick up where you left off.'});
    s.inbox=s.inbox.slice(0,80);
  });
}

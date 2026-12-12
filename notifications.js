(()=>{'use strict';
const bell=document.getElementById('notificationBell'),panel=document.getElementById('notificationPanel');
if(!bell||!panel)return;
const badge=document.getElementById('notificationBadge'),list=document.getElementById('notificationList');
const filters=document.getElementById('notificationFilters'),permissionNote=document.getElementById('notificationPermissionNote');
const STORE='ekaNotificationReadIds',SEEN='ekaNotificationSeenIds';
let items=[],activeFilter='all';
const read=(k)=>{try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(_){return[]}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=x=>({services:'🏛️',news:'📢',jobs:'💼',water:'💧',payments:'💳',appointments:'📅',complaints:'✉️'})[x]||'🔔';
const target=x=>x.service?document.querySelector('[data-service="'+CSS.escape(x.service)+'"]'):null;
function draw(){
 const done=read(STORE),unread=items.filter(x=>!done.includes(String(x.id))).length;
 badge.hidden=!unread;badge.textContent=unread>99?'99+':String(unread);
 const shown=items.filter(x=>activeFilter==='all'||x.category===activeFilter||(activeFilter==='services'&&['water','payments','appointments','complaints','services'].includes(x.category)));
 list.innerHTML=shown.length?shown.map(x=>'<a href="'+(x.category==='news'?'#news':'#services')+'" class="notification-item '+(done.includes(String(x.id))?'':'unread')+'" data-notice="'+esc(x.id)+'"><span class="notification-item-icon">'+icon(x.category)+'</span><span class="notification-item-content"><b>'+esc(x.title)+'</b><p>'+esc(x.message)+'</p><small>'+esc(x.date||'')+'</small></span>'+(done.includes(String(x.id))?'':'<i class="notification-unread-dot"></i>')+'</a>').join(''):'<p class="notification-empty">እስካሁን ማሳወቂያ የለም።<br>አዲስ ዜና፣ የአገልግሎት ሁኔታና ማስታወቂያ እዚህ ይታያሉ።';
}
async function refresh(){
 try{
  const res=await fetch('./notifications.json?ts='+Date.now(),{cache:'no-store'});
  if(!res.ok)throw new Error('HTTP '+res.status);
  const data=await res.json();const next=Array.isArray(data.notifications)?data.notifications:[];
  const seen=read(SEEN),fresh=next.filter(x=>x&&x.id&&!seen.includes(String(x.id)));
  items=next.filter(x=>x&&x.id).sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
  if(fresh.length&&'Notification'in window&&Notification.permission==='granted'){
   fresh.slice(0,3).forEach(x=>{try{if('serviceWorker'in navigator)navigator.serviceWorker.ready.then(r=>r.showNotification(x.title||'EKA ማሳወቂያ',{body:x.message||'',icon:'assets/eka-logo.jpg',tag:String(x.id),data:{url:x.url||'./'}}));else new Notification(x.title||'EKA ማሳወቂያ',{body:x.message||''});}catch(_){}});
  }
  write(SEEN,[...new Set([...seen,...next.filter(x=>x&&x.id).map(x=>String(x.id))])].slice(-500));
  draw();
 }catch(e){if(!items.length)list.innerHTML='<p class="notification-empty">ማሳወቂያ መጫን አልተቻለም። እባክዎ ኢንተርኔትዎን ያረጋግጡ።</p>';console.warn('EKA notifications:',e);}
}
function open(){panel.hidden=false;bell.setAttribute('aria-expanded','true');draw();refresh();}
function close(){panel.hidden=true;bell.setAttribute('aria-expanded','false');}
bell.addEventListener('click',()=>panel.hidden?open():close());
document.getElementById('notificationClose').addEventListener('click',close);
filters.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;activeFilter=b.dataset.filter;filters.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));draw();});
list.addEventListener('click',e=>{
 const a=e.target.closest('[data-notice]');if(!a)return;
 const id=a.dataset.notice;write(STORE,[...new Set([...read(STORE),id])]);const item=items.find(x=>String(x.id)===id);
 if(item&&item.category==='news'){const n=document.querySelector('a[href="#news"]');if(n)n.click();}
 else if(item&&item.service){const card=target(item);if(card)card.click();else location.hash='#services';}
 write(STORE,[...new Set([...read(STORE),id])]);close();setTimeout(draw,100);
});
document.getElementById('enableNotifications').addEventListener('click',async()=>{
 if(!('Notification'in window)){permissionNote.textContent='ይህ አሳሽ የማሳወቂያ ፈቃድን አይደግፍም።';return;}
 try{const p=await Notification.requestPermission();permissionNote.textContent=p==='granted'?'ፈቃድ ተሰጥቷል። ስልኩ ዝግ ሲሆን ለማሳወቅ የPush አገልጋይ ግንኙነት ገና ይፈልጋል።':p==='denied'?'ፈቃዱ ተከልክሏል። ከChrome Settings ማብራት ይችላሉ።':'ፈቃድ አልተሰጠም።';}
 catch(_){permissionNote.textContent='ፈቃድ መጠየቅ አልተቻለም።';}
});
document.addEventListener('click',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!bell.contains(e.target))close();});
if('serviceWorker'in navigator){navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('EKA service worker:',e));}
refresh();window.addEventListener('focus',refresh);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});setInterval(()=>{if(!document.hidden)refresh();},60000);
})();
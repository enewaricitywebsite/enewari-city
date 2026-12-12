(()=>{'use strict';
const ticker=document.getElementById('newsTickerTrack'),viewport=document.getElementById('newsTicker'),feed=document.getElementById('newsFeedPanel');
if(!ticker||!viewport||!feed)return;
const gallery=[
'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85',
'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85',
'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85',
'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=85',
'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85',
'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85',
'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=85',
'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=85',
'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85',
'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=85'
];
const items=[
{id:'city',type:'የከተማ ልማት',title:'እነዋሪን በጋራ እንገንባ',summary:'ስለ ከተማ ልማትና የሕዝብ ተሳትፎ መረጃ።',body:'በዚህ ክፍል የከተማው የልማት ዕቅዶች፣ የሕዝብ ተሳትፎ እና የሥራ እንቅስቃሴ ዝርዝር ይቀርባል።',images:['assets/mayor-office-building.jpg']},
{id:'notice',type:'ይፋዊ ማስታወቂያ',title:'የሕዝብ ማስታወቂያዎች',summary:'የአስተዳደሩ ይፋዊ ማስታወቂያዎች የሚታዩበት ቦታ።',body:'አዳዲስ ይፋዊ ማስታወቂያዎች፣ የማመልከቻ ጊዜያት እና ለነዋሪዎች የሚያስፈልጉ ማሳሰቢያዎች በዚህ ክፍል ይቀርባሉ።',images:['assets/announcement.jpg',gallery[0]]},
{id:'services',type:'የአገልግሎት መረጃ',title:'የዲጂታል አገልግሎቶች መረጃ',summary:'የከተማውን ዲጂታል አገልግሎቶች እንዴት መጠቀም እንደሚቻል።',body:'በEKA ፖርታል የሚገኙ አገልግሎቶችን ለመጠቀም ተጠቃሚዎች ተዛማጅ ካርዱን በመክፈት መመሪያውን ማንበብ ይችላሉ።',images:['assets/mayor-office-building.jpg',...gallery.slice(0,3)]},
{id:'community',type:'የሕዝብ ተሳትፎ',title:'የማኅበረሰብ ተሳትፎ',summary:'የነዋሪዎች ሀሳብና አስተያየት የሚሰበሰብበት ክፍል።',body:'የነዋሪዎች ሀሳብ፣ ጥያቄ እና አስተያየት ለከተማው እድገት ጠቃሚ ነው።',images:['assets/announcement.jpg',...gallery.slice(0,3)]},
{id:'jobs',type:'የሥራ መረጃ',title:'የሥራ ዕድል ማስታወቂያዎች',summary:'የሥራ ጥሪዎችና የሥራ ፈላጊ መረጃዎች የሚቀርቡበት ቦታ።',body:'የሥራ ዕድል ማስታወቂያዎች ሲኖሩ የሥራ መደቡ፣ መስፈርቶች፣ የማመልከቻ መንገድና የመጨረሻ ቀን በዚህ ክፍል ይገለጻሉ።',images:['assets/mayor-office-building.jpg',...gallery.slice(0,3)]},
{id:'water',type:'የውሃ አገልግሎት',title:'የውሃ አገልግሎት ማሳሰቢያ',summary:'ከውሃ አገልግሎት ጋር የተያያዙ መረጃዎች።',body:'የውሃ አገልግሎት ለውጦች፣ የጥገና ማሳሰቢያዎች ወይም ሌሎች ይፋዊ መረጃዎች ሲኖሩ በዚህ ክፍል ይታያሉ።',images:['assets/announcement.jpg',...gallery.slice(0,3)]},
{id:'events',type:'ዝግጅትና ስብሰባ',title:'የከተማ ዝግጅቶችና ስብሰባዎች',summary:'የሕዝብ ስብሰባና የከተማ ዝግጅት መረጃ።',body:'የከተማው የሕዝብ ስብሰባዎች፣ የማኅበረሰብ ውይይቶች እና ዝግጅቶች ቀን፣ ቦታና የተሳትፎ መመሪያ በዚህ ክፍል ይገለጻሉ።',images:['assets/mayor-office-building.jpg',...gallery.slice(0,3)]},
{id:'projects',type:'የልማት ፕሮጀክት',title:'የልማት ፕሮጀክቶች መረጃ',summary:'የልማት ፕሮጀክቶች ሁኔታና መረጃ።',body:'በከተማው የሚከናወኑ የልማት ፕሮጀክቶች ዓላማ፣ የሥራ ደረጃና የሚጠበቀው ውጤት በዚህ ክፍል ሊቀርብ ይችላል።',images:['assets/announcement.jpg',...gallery.slice(0,3)]}
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??d}catch(e){return d}},write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const card=x=>'<button class="news-ticker-card" type="button" data-news-id="'+x.id+'"><span class="news-ticker-photo"><img src="'+x.images[0]+'" alt="" loading="lazy"><img class="ticker-logo" src="assets/eka-logo.jpg" alt="EKA"></span><span class="news-ticker-copy"><span>'+esc(x.type)+'</span><b>'+esc(x.title)+'</b><small>ዝርዝሩን ይክፈቱ ↗</small></span></button>';
ticker.innerHTML=items.map(card).join('')+items.map(card).join('');
let dragX=0,dragging=false,moved=false;
viewport.addEventListener('pointerdown',e=>{dragX=e.clientX;dragging=true;moved=false;ticker.style.animationPlayState='paused';});
viewport.addEventListener('pointermove',e=>{if(!dragging)return;const dx=e.clientX-dragX;if(Math.abs(dx)>3)moved=true;if(moved){viewport.scrollLeft-=dx;dragX=e.clientX;}});
const endDrag=()=>{if(!dragging)return;dragging=false;setTimeout(()=>{ticker.style.animationPlayState='running';moved=false;},120);};
viewport.addEventListener('pointerup',endDrag);viewport.addEventListener('pointercancel',endDrag);viewport.addEventListener('pointerleave',endDrag);
const feedHomeParent=feed.parentNode,feedHomeNext=feed.nextSibling;
function closeNewsFolder(){feed.hidden=true;feed.classList.remove('is-open');if(feedHomeParent)feedHomeParent.insertBefore(feed,feedHomeNext);document.body.classList.remove('news-folder-lock');}
let currentNewsFolder=null;
function renderFeed(focusId){
currentNewsFolder=focusId||null;
const selected=focusId?items.filter(x=>x.id===focusId):items;
feed.innerHTML='<div class="news-folder-top"><button class="news-back-button" id="closeNewsFeed" type="button">← ወደ መነሻ ተመለስ</button><div class="news-folder-brand"><img src="assets/eka-logo.jpg" alt="EKA"><span><b>የእነዋሪ ከተማ አስተዳደር</b><small>ዜናና ማስታወቂያ</small></span></div></div><div class="news-folder-content"><div class="news-feed-head"><div><span class="eyebrow blue-eyebrow">EKA • NEWS &amp; UPDATES</span><h2>'+(focusId?esc(selected[0]?.title||'ዜና'):'ዜናና ማስታወቂያዎች')+'</h2></div></div><div class="news-feed-list">'+selected.map(post).join('')+'</div><p class="news-demo-note">ይህ የዲዛይን ማሳያ ይዘት ነው። ላይክና አስተያየቶች በዚህ አሳሽ ላይ ብቻ ይቀመጣሉ።</p></div>';
feed.hidden=false;feed.classList.add('is-open');document.body.appendChild(feed);document.body.classList.add('news-folder-lock');
document.getElementById('closeNewsFeed').onclick=closeNewsFolder;
}

function post(x){
const likes=read('ekaNewsLikes',{}),counts=read('ekaNewsLikeCounts',{}),comments=read('ekaNewsComments',{}),list=Array.isArray(comments[x.id])?comments[x.id]:[];
const photos=Array.isArray(x.images)?x.images.filter(Boolean):[];
const photoHtml=photos.length?'<div class="news-photo-grid photo-count-'+Math.min(photos.length,5)+'">'+photos.slice(0,4).map((src,i)=>'<button class="news-photo-tile" type="button" data-gallery="'+x.id+'" data-photo-index="'+i+'"><img src="'+esc(src)+'" alt="'+esc(x.title)+' – ፎቶ '+(i+1)+'" loading="lazy">'+(i===3&&photos.length>4?'<span class="news-photo-more">+'+(photos.length-4)+'</span>':'')+'</button>').join('')+'</div>':'';
return '<article class="news-post" data-post-id="'+x.id+'"><div class="news-post-author"><img src="assets/eka-logo.jpg" alt="EKA"><div><b>የእነዋሪ ከተማ አስተዳደር</b><small>'+esc(x.type)+' · ይፋዊ ገጽ</small></div><span>•••</span></div><div class="news-post-text"><h3>'+esc(x.title)+'</h3><p>'+esc(x.body)+'</p></div>'+photoHtml+'<div class="news-post-stats"><span>♥ '+(Number(counts[x.id])||0)+' ላይክ</span><span>💬 '+list.length+' አስተያየት</span></div><div class="news-post-actions"><button class="news-like-button '+(likes[x.id]?'is-liked':'')+'" data-like="'+x.id+'" type="button">'+(likes[x.id]?'♥ ወደድኩት':'♡ ላይክ')+'</button><button data-comment="'+x.id+'" type="button">💬 አስተያየት</button></div><div class="news-comment-area"><div class="news-comment-list">'+(list.length?list.map(c=>'<div class="news-comment-item"><b>ጎብኚ</b> '+esc(c.text)+'</div>').join(''):'<small class="news-comment-empty">አስተያየት ያስቀምጡ።</small>')+'</div><form class="news-comment-form" data-form="'+x.id+'"><input maxlength="500" name="comment" placeholder="አስተያየት ይጻፉ..." required><button type="submit">ላክ</button></form></div></article>';
}
function openNewsGallery(id,index){
const item=items.find(x=>x.id===id);if(!item||!item.images?.length)return;let at=index;
let v=document.getElementById('newsPhotoViewer');
if(!v){v=document.createElement('div');v.id='newsPhotoViewer';v.className='news-photo-viewer';v.innerHTML='<button class="photo-viewer-close">×</button><button class="photo-viewer-prev">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="photo-viewer-next">›</button>';document.body.appendChild(v);}
const draw=()=>{v.querySelector('img').src=item.images[at];v.querySelector('figcaption').textContent=item.title+' · '+(at+1)+' / '+item.images.length;v.querySelector('.photo-viewer-prev').disabled=at===0;v.querySelector('.photo-viewer-next').disabled=at===item.images.length-1;};
v.querySelector('.photo-viewer-close').onclick=()=>v.classList.remove('is-visible');
v.querySelector('.photo-viewer-prev').onclick=()=>{at=Math.max(0,at-1);draw();};
v.querySelector('.photo-viewer-next').onclick=()=>{at=Math.min(item.images.length-1,at+1);draw();};
v.onclick=e=>{if(e.target===v)v.classList.remove('is-visible');};draw();v.classList.add('is-visible');
}

document.addEventListener('click',e=>{
const newsNav=e.target.closest('a[href="#news"]');if(newsNav){e.preventDefault();renderFeed();feed.scrollIntoView({behavior:'smooth',block:'start'});return;}
const tickerButton=e.target.closest('[data-news-id]');if(tickerButton){if(moved){moved=false;return;}renderFeed(tickerButton.dataset.newsId);feed.scrollIntoView({behavior:'smooth',block:'start'});return;}
const photo=e.target.closest('[data-gallery]');if(photo){openNewsGallery(photo.dataset.gallery,Number(photo.dataset.photoIndex)||0);return;}
const like=e.target.closest('[data-like]');if(like){const id=like.dataset.like,l=read('ekaNewsLikes',{}),n=read('ekaNewsLikeCounts',{});l[id]=!l[id];n[id]=Math.max(0,(Number(n[id])||0)+(l[id]?1:-1));write('ekaNewsLikes',l);write('ekaNewsLikeCounts',n);renderFeed(currentNewsFolder);return;}
const comment=e.target.closest('[data-comment]');if(comment){const field=feed.querySelector('[data-form="'+comment.dataset.comment+'"] input');if(field)field.focus();}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const v=document.getElementById('newsPhotoViewer');if(v)v.classList.remove('is-visible');if(!feed.hidden)closeNewsFolder();}});
feed.addEventListener('submit',e=>{const form=e.target.closest('[data-form]');if(!form)return;e.preventDefault();const id=form.dataset.form,field=form.elements.comment,value=field.value.trim();if(!value)return;const all=read('ekaNewsComments',{});if(!Array.isArray(all[id]))all[id]=[];all[id].push({text:value.slice(0,500)});write('ekaNewsComments',all);renderFeed(currentNewsFolder);});
})();
(()=>{'use strict';
const ticker=document.getElementById('newsTickerTrack'),viewport=document.getElementById('newsTicker'),feed=document.getElementById('newsFeedPanel');
if(!ticker||!viewport||!feed)return;
const gallery=[
 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80',
 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=80',
 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1000&q=80',
 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1000&q=80'
];
const items=[
{id:'city',type:'የከተማ ልማት',title:'እነዋሪን በጋራ እንገንባ',summary:'ስለ ከተማ ልማትና የሕዝብ ተሳትፎ መረጃ።',body:'በዚህ ክፍል የከተማው የልማት ዕቅዶች፣ የሕዝብ ተሳትፎ እና የሥራ እንቅስቃሴ ዝርዝር ይቀርባል።',images:['assets/mayor-office-building.jpg',...gallery.slice(0,3)]},
{id:'notice',type:'ይፋዊ ማስታወቂያ',title:'የሕዝብ ማስታወቂያዎች',summary:'የአስተዳደሩ ይፋዊ ማስታወቂያዎች የሚታዩበት ቦታ።',body:'አዳዲስ ይፋዊ ማስታወቂያዎች፣ የማመልከቻ ጊዜያት እና ለነዋሪዎች የሚያስፈልጉ ማሳሰቢያዎች በዚህ ክፍል ይቀርባሉ።',images:['assets/announcement.jpg',...gallery.slice(0,3)]},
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
function renderFeed(focusId){
feed.innerHTML='<div class="news-feed-head"><div><span class="eyebrow blue-eyebrow">EKA • NEWS &amp; UPDATES</span><h2>ዜናና ማስታወቂያዎች</h2><p>የከተማው ዜናዎችና ይፋዊ ማስታወቂያዎች</p></div><button class="news-back-button" id="closeNewsFeed" type="button">✕ ዝጋ</button></div><div class="news-feed-list">'+items.map(post).join('')+'</div><p class="news-demo-note">ይህ የዲዛይን ማሳያ ይዘት ነው። ላይክና አስተያየቶች በዚህ አሳሽ ላይ ብቻ ይቀመጣሉ፤ ለሁሉም ተጠቃሚዎች እንዲታዩ የአገልጋይ ግንኙነት ያስፈልጋል።</p>';
feed.hidden=false;
document.getElementById('closeNewsFeed').onclick=()=>{feed.hidden=true;};
if(focusId){const target=feed.querySelector('[data-post-id="'+focusId+'"]');if(target)setTimeout(()=>target.scrollIntoView({behavior:'smooth',block:'start'}),60);}
}
function post(x){
const likes=read('ekaNewsLikes',{}),counts=read('ekaNewsLikeCounts',{}),comments=read('ekaNewsComments',{}),list=Array.isArray(comments[x.id])?comments[x.id]:[];
const pics=x.images.slice(0,5).map((src,i)=>'<img src="'+src+'" alt="'+esc(x.title)+' – ፎቶ '+(i+1)+'" loading="lazy">').join('');
return '<article class="news-post" data-post-id="'+x.id+'"><div class="news-post-author"><img src="assets/eka-logo.jpg" alt="EKA"><div><b>የእነዋሪ ከተማ አስተዳደር</b><small>'+esc(x.type)+' · ይፋዊ ገጽ</small></div><span>•••</span></div><div class="news-post-text"><h3>'+esc(x.title)+'</h3><p>'+esc(x.body)+'</p></div><div class="news-photo-grid">'+pics+'</div><div class="news-post-stats"><span>♥ '+(Number(counts[x.id])||0)+' ላይክ</span><span>💬 '+list.length+' አስተያየት</span></div><div class="news-post-actions"><button class="news-like-button '+(likes[x.id]?'is-liked':'')+'" data-like="'+x.id+'" type="button">'+(likes[x.id]?'♥ ወደድኩት':'♡ ላይክ')+'</button><button class="news-comment-jump" data-comment="'+x.id+'" type="button">💬 አስተያየት</button></div><div class="news-comment-area"><div class="news-comment-list">'+(list.length?list.map(c=>'<div class="news-comment-item"><b>ጎብኚ</b> '+esc(c.text)+'</div>').join(''):'<small class="news-comment-empty">አስተያየት ያስቀምጡ።</small>')+'</div><form class="news-comment-form" data-form="'+x.id+'"><input maxlength="500" name="comment" placeholder="አስተያየት ይጻፉ..." required><button type="submit">ላክ</button></form></div></article>';
}
document.addEventListener('click',e=>{
const newsNav=e.target.closest('a[href="#news"]');if(newsNav){e.preventDefault();renderFeed();feed.scrollIntoView({behavior:'smooth',block:'start'});return;}
const tickerButton=e.target.closest('[data-news-id]');if(tickerButton){if(moved){moved=false;return;}renderFeed(tickerButton.dataset.newsId);feed.scrollIntoView({behavior:'smooth',block:'start'});return;}
const like=e.target.closest('[data-like]');if(like){const id=like.dataset.like,l=read('ekaNewsLikes',{}),n=read('ekaNewsLikeCounts',{});l[id]=!l[id];n[id]=Math.max(0,(Number(n[id])||0)+(l[id]?1:-1));write('ekaNewsLikes',l);write('ekaNewsLikeCounts',n);renderFeed();return;}
const comment=e.target.closest('[data-comment]');if(comment){const field=feed.querySelector('[data-form="'+comment.dataset.comment+'"] input');if(field)field.focus();}
});
feed.addEventListener('submit',e=>{const form=e.target.closest('[data-form]');if(!form)return;e.preventDefault();const id=form.dataset.form,field=form.elements.comment,value=field.value.trim();if(!value)return;const all=read('ekaNewsComments',{});if(!Array.isArray(all[id]))all[id]=[];all[id].push({text:value.slice(0,500)});write('ekaNewsComments',all);renderFeed(id);});
})();
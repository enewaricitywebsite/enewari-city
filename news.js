(()=>{'use strict';
const ticker=document.getElementById('newsTickerTrack'),grid=document.getElementById('newsGrid'),detail=document.getElementById('newsDetailPanel');if(!ticker||!grid||!detail)return;
const items=[
{id:'city',type:'የከተማ ልማት',title:'እነዋሪን በጋራ እንገንባ',summary:'ስለ ከተማ ልማትና የሕዝብ ተሳትፎ መረጃ።',body:'በዚህ ክፍል የከተማው የልማት ዕቅዶች፣ የሕዝብ ተሳትፎ እና የሥራ እንቅስቃሴ ዝርዝር ይቀርባል። እውነተኛ ይፋዊ መረጃ ሲዘጋጅ እዚህ ይጨመራል።',image:'assets/mayor-office-building.jpg'},
{id:'notice',type:'ይፋዊ ማስታወቂያ',title:'የሕዝብ ማስታወቂያዎች',summary:'የአስተዳደሩ ይፋዊ ማስታወቂያዎች የሚታዩበት ቦታ።',body:'አዳዲስ ይፋዊ ማስታወቂያዎች፣ የማመልከቻ ጊዜያት እና ለነዋሪዎች የሚያስፈልጉ ማሳሰቢያዎች በዚህ ክፍል ይቀርባሉ።',image:'assets/announcement.jpg'},
{id:'services',type:'የአገልግሎት መረጃ',title:'የዲጂታል አገልግሎቶች መረጃ',summary:'የከተማውን ዲጂታል አገልግሎቶች እንዴት መጠቀም እንደሚቻል።',body:'በEKA ፖርታል የሚገኙ አገልግሎቶችን ለመጠቀም ተጠቃሚዎች ተዛማጅ ካርዱን በመክፈት መመሪያውን ማንበብ ይችላሉ።',image:'assets/mayor-office-building.jpg'},
{id:'community',type:'የሕዝብ ተሳትፎ',title:'የማኅበረሰብ ተሳትፎ',summary:'የነዋሪዎች ሀሳብና አስተያየት የሚሰበሰብበት ክፍል።',body:'የነዋሪዎች ሀሳብ፣ ጥያቄ እና አስተያየት ለከተማው እድገት ጠቃሚ ነው። በዚህ ክፍል የሕዝብ ውይይቶችና የተሳትፎ መረጃዎች ይቀርባሉ።',image:'assets/mayor-office-building.jpg'},
{id:'jobs',type:'የሥራ መረጃ',title:'የሥራ ዕድል ማስታወቂያዎች',summary:'የሥራ ጥሪዎችና የሥራ ፈላጊ መረጃዎች የሚቀርቡበት ቦታ።',body:'የሥራ ዕድል ማስታወቂያዎች ሲኖሩ የሥራ መደቡ፣ መስፈርቶች፣ የማመልከቻ መንገድና የመጨረሻ ቀን በዚህ ክፍል ይገለጻሉ።',image:'assets/announcement.jpg'},
{id:'water',type:'የውሃ አገልግሎት',title:'የውሃ አገልግሎት ማሳሰቢያ',summary:'ከውሃ አገልግሎት ጋር የተያያዙ መረጃዎች።',body:'የውሃ አገልግሎት ለውጦች፣ የጥገና ማሳሰቢያዎች ወይም ሌሎች ይፋዊ መረጃዎች ሲኖሩ በዚህ ክፍል ይታያሉ።',image:'assets/mayor-office-building.jpg'},
{id:'events',type:'ዝግጅትና ስብሰባ',title:'የከተማ ዝግጅቶችና ስብሰባዎች',summary:'የሕዝብ ስብሰባና የከተማ ዝግጅት መረጃ።',body:'የከተማው የሕዝብ ስብሰባዎች፣ የማኅበረሰብ ውይይቶች እና ዝግጅቶች ቀን፣ ቦታና የተሳትፎ መመሪያ በዚህ ክፍል ይገለጻሉ።',image:'assets/announcement.jpg'},
{id:'projects',type:'የልማት ፕሮጀክት',title:'የልማት ፕሮጀክቶች መረጃ',summary:'የልማት ፕሮጀክቶች ሁኔታና መረጃ።',body:'በከተማው የሚከናወኑ የልማት ፕሮጀክቶች ዓላማ፣ የሥራ ደረጃና የሚጠበቀው ውጤት በዚህ ክፍል ሊቀርብ ይችላል።',image:'assets/mayor-office-building.jpg'}
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??d}catch(e){return d}},write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const tickerCard=x=>'<a class="news-ticker-card" href="#news" data-news-id="'+x.id+'"><span class="news-ticker-photo"><img src="'+x.image+'" alt="" loading="lazy"><img class="ticker-logo" src="assets/eka-logo.jpg" alt="EKA"></span><span class="news-ticker-copy"><span>'+esc(x.type)+'</span><b>'+esc(x.title)+'</b><small>ዝርዝሩን ይመልከቱ ↗</small></span></a>';
ticker.innerHTML=items.map(tickerCard).join('')+items.map(tickerCard).join('');
grid.innerHTML=items.map(x=>'<article class="news-card"><img src="'+x.image+'" alt="" loading="lazy"><div><span>'+esc(x.type)+'</span><h3>'+esc(x.title)+'</h3><p>'+esc(x.summary)+'</p><a class="news-card-open" href="#news" data-news-id="'+x.id+'">ዝርዝሩን ይመልከቱ ↗</a></div></article>').join('');
function openArticle(id){
const x=items.find(v=>v.id===id);if(!x)return;
const likes=read('ekaNewsLikes',{}),counts=read('ekaNewsLikeCounts',{}),all=read('ekaNewsComments',{}),comments=Array.isArray(all[id])?all[id]:[],liked=!!likes[id];
detail.innerHTML='<div class="news-detail-top"><button class="news-back-button" type="button" id="newsDetailBack">← ወደ ዜናዎች ተመለስ</button><div class="news-detail-brand"><img src="assets/eka-logo.jpg" alt="EKA"><span>ENEWARI CITY ADMINISTRATION</span></div></div><div class="news-detail-layout"><img class="news-detail-image" src="'+x.image+'" alt=""><div class="news-detail-copy"><span>'+esc(x.type)+'</span><h3>'+esc(x.title)+'</h3><p>'+esc(x.body)+'</p><div class="news-interactions"><button class="news-like-button '+(liked?'is-liked':'')+'" type="button" id="newsLikeButton" aria-pressed="'+liked+'">'+(liked?'♥ ወደድኩት':'♡ ላይክ')+' <b>'+(Number(counts[id])||0)+'</b></button><span class="news-comment-count">💬 '+comments.length+' አስተያየት</span></div><div class="news-comments"><h4>አስተያየቶች</h4><div class="news-comment-list">'+(comments.length?comments.map(c=>'<div class="news-comment-item"><small>ጎብኚ</small>'+esc(c.text)+'</div>').join(''):'<div class="news-comment-empty">እስካሁን አስተያየት የለም።</div>')+'</div><form class="news-comment-form" id="newsCommentForm"><textarea id="newsCommentText" maxlength="500" placeholder="አስተያየትዎን ይጻፉ..." required></textarea><button type="submit">አስተያየት ላክ</button></form></div></div></div><p class="news-demo-note">ላይክና አስተያየቶች በዚህ መሣሪያ/አሳሽ ላይ ብቻ ይቀመጣሉ። ለሁሉም ተጠቃሚዎች እንዲታዩ የአገልጋይ ግንኙነት ያስፈልጋል።</p>';
detail.hidden=false;
document.getElementById('newsDetailBack').onclick=()=>{detail.hidden=true;grid.scrollIntoView({behavior:'smooth',block:'start'})};
document.getElementById('newsLikeButton').onclick=()=>{const l=read('ekaNewsLikes',{}),n=read('ekaNewsLikeCounts',{});l[id]=!l[id];n[id]=Math.max(0,(Number(n[id])||0)+(l[id]?1:-1));write('ekaNewsLikes',l);write('ekaNewsLikeCounts',n);openArticle(id)};
document.getElementById('newsCommentForm').onsubmit=e=>{e.preventDefault();const field=document.getElementById('newsCommentText'),text=field.value.trim();if(!text)return;const c=read('ekaNewsComments',{});if(!Array.isArray(c[id]))c[id]=[];c[id].push({text:text.slice(0,500)});write('ekaNewsComments',c);openArticle(id)};
detail.scrollIntoView({behavior:'smooth',block:'start'});
}
document.addEventListener('click',e=>{const link=e.target.closest('[data-news-id]');if(!link)return;e.preventDefault();openArticle(link.dataset.newsId)});
})();
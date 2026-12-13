(()=>{
"use strict";
const $=(s)=>document.querySelector(s),$$=(s)=>Array.from(document.querySelectorAll(s));
const t={
am:{
nav:["⌂ መነሻ","አገልግሎቶች","ስለ እኛ","ዜናና ማስታወቂያ","ሪፖርቶች","ያግኙን"],
heroTitle:"እነዋሪን በጋራ\nእንገንባ!",heroText:"ግልጽ አስተዳደር፣ ቀልጣፋ አገልግሎት፣\nዘላቂ ልማት ለሁሉም ነዋሪዎች።",heroCta:"አገልግሎቶችን ይመልከቱ ➜",
introEyebrow:"WELCOME TO ENEWARI",introTitle:"እንኳን ወደ እነዋሪ ከተማ አስተዳደር በደህና መጡ",introText:"የከተማውን አገልግሎቶች በቀላሉ ያግኙ፤ መረጃ ይከታተሉ፤ ማመልከቻዎንም በዲጂታል መንገድ ያቅርቡ።",stripTitle:"የሕዝብ አገልግሎት በአንድ ቦታ",stripText:"ተደራሽነት • ግልጽነት • ተጠያቂነት • ቅልጥፍና",
servicesEyebrow:"DIGITAL PUBLIC SERVICES",servicesTitle:"የአስተዳደሩ አገልግሎቶች",servicesText:"የሚፈልጉትን አገልግሎት ከታች ይምረጡ። ካርዱን ሲጫኑ የአገልግሎቱ ዝርዝርና ማመልከቻ ቅጽ ይከፈታል።",
reportsEyebrow:"PUBLIC PERFORMANCE",reportsTitle:"የተቋማት የሥራ አፈጻጸም",reportsText:"የተቋማት ሪፖርቶች በግልጽነት ለሕዝብ እንዲደርሱ።",reportsNotice:"ኦፊሴላዊ ሪፖርቶች በቅርቡ ይታተማሉ",reportsSub:"የተረጋገጡ የአስተዳደሩ መረጃዎች ሲዘጋጁ እዚህ ይቀርባሉ።",
contactEyebrow:"WE ARE HERE TO HELP",contactTitle:"ለተጨማሪ መረጃ ያግኙን",contactText:"የእነዋሪ ከተማ አስተዳደር ከንቲባ ቢሮ",emailCta:"ኢሜይል ይላኩ ➜",
cards:{
institutions:["የተቋማት መመሪያ","Institutions Directory","የከተማውን ተቋማት መረጃና አድራሻ ያግኙ。","ክፈት ↗"],
vital:["ወሳኝ ኩነት ምዝገባ","Vital Events Registration","የልደት፣ ጋብቻና ሌሎች ኩነቶች ምዝገባ ጥያቄ ያቅርቡ።","ክፈት ↗"],
appointment:["ቀጠሮ ማስያዣ","Appointment Booking","ከቢሮዎችና ከተቋማት ጋር ቀጠሮ ይያዙ።","ክፈት ↗"],
payments:["ክፍያዎችና ደረሰኞች","Payments & Receipts","የክፍያ ማረጋገጫ፣ ደረሰኝ ወይም የክፍያ መረጃ ጥያቄ ያቅርቡ።","ክፈት ↗"],
housemap:["የቤት ካርታ አገልግሎት","House Map Application","የቤት ካርታ አገልግሎት ማመልከቻ ያስገቡ።","ክፈት ↗"],
property:["የንብረት ማስተላለፍ","Property Transfer","የንብረት ማስተላለፍ ጥያቄና ሰነዶች ያቅርቡ።","ክፈት ↗"],
job:["የሥራ ፈላጊ ምዝገባ","Job Seeker Registration","የሥራ ፈላጊነት መረጃዎን ያስመዝግቡ።","ክፈት ↗"],
residence:["የነዋሪነት ምዝገባና መልቀቂያ","Residence Registration & Clearance","የነዋሪነት ማረጋገጫ፣ ምዝገባ ወይም መልቀቂያ ይጠይቁ።","ክፈት ↗"],
complaint:["አጠቃላይ ቅሬታ ማቅረቢያ","General Complaint","የአገልግሎት ችግርና ቅሬታዎን ያሳውቁን።","ቅሬታ ያቅርቡ ↗"],
"water-complaint":["የውሃ አገልግሎት ቅሬታ","Water Service Complaint","የውሃ መቋረጥ፣ ፍሳሽና ሌሎች ችግሮችን ያሳውቁ።","ቅሬታ ያቅርቡ ↗"],
"water-application":["የውሃ አገልግሎት ማመልከቻ","Water Service Application","አዲስ የውሃ ግንኙነትና ሌሎች ጥያቄዎችን ያስገቡ።","ማመልከቻ ያስገቡ ↗"],
mayor:["የከንቲባ ቢሮ አገልግሎት","Mayor's Office Services","ለከንቲባ ቢሮ ጥያቄና የስብሰባ ቀጠሮ ያቅርቡ።","ክፈት ↗"]
},
quick:[["የውሃ ቅሬታ","Water Complaint"],["የውሃ ማመልከቻ","Water Application"],["ቀጠሮ ማስያዣ","Appointment"],["ቅሬታ ማቅረቢያ","Submit a Complaint"]],
assistant:"ሰላም! እንኳን ወደ እነዋሪ ከተማ አስተዳደር በደህና መጡ። ስለ አገልግሎቶቻችን ይጠይቁኝ። ለምሳሌ፦ “የውሃ ቅሬታ እንዴት አቀርባለሁ?”"
},
en:{
nav:["⌂ Home","Services","About","News & Notices","Reports","Contact"],
heroTitle:"Building Enewari\nTogether!",heroText:"Transparent administration, efficient services,\nsustainable development for every resident.",heroCta:"Explore Services ➜",
introEyebrow:"WELCOME TO ENEWARI",introTitle:"Welcome to Enewari City Administration",introText:"Access city services easily, follow updates and submit your applications digitally.",stripTitle:"Public services in one place",stripText:"Accessibility • Transparency • Accountability • Efficiency",
servicesEyebrow:"DIGITAL PUBLIC SERVICES",servicesTitle:"Administration Services",servicesText:"Choose the service you need below. Select a card to view service details and the application form.",
reportsEyebrow:"PUBLIC PERFORMANCE",reportsTitle:"Institutional Performance",reportsText:"Institutional reports are shared with the public transparently.",reportsNotice:"Official reports will be published soon",reportsSub:"Verified administration data will be published here when available.",
contactEyebrow:"WE ARE HERE TO HELP",contactTitle:"Contact us for more information",contactText:"Enewari City Administration — Mayor's Office",emailCta:"Send an email ➜",
cards:{
institutions:["Institutions Directory","Institutions Directory","Find information and contact details for city institutions.","Open ↗"],
vital:["Vital Events Registration","Vital Events Registration","Submit a request to register births, marriages and other vital events.","Open ↗"],
appointment:["Appointment Booking","Appointment Booking","Request an appointment with an office or institution.","Open ↗"],
payments:["Payments & Receipts","Payments & Receipts","Submit a payment verification or receipt inquiry.","Open ↗"],
housemap:["House Map Service","House Map Application","Submit an application for house-map services.","Open ↗"],
property:["Property Transfer","Property Transfer","Submit a property-transfer request and supporting documents.","Open ↗"],
job:["Job Seeker Registration","Job Seeker Registration","Register your job-seeker information.","Open ↗"],
residence:["Residence Registration & Clearance","Residence Registration & Clearance","Request residence registration, certification or clearance.","Open ↗"],
complaint:["Submit a General Complaint","General Complaint","Report a service issue or submit a complaint.","Submit complaint ↗"],
"water-complaint":["Water Service Complaint","Water Service Complaint","Report water interruptions, leaks and other water-service issues.","Submit complaint ↗"],
"water-application":["Water Service Application","Water Service Application","Apply for a new water connection or another water service.","Apply ↗"],
mayor:["Mayor's Office Services","Mayor's Office Services","Submit a request or ask for an appointment with the Mayor's Office.","Open ↗"]
},
quick:[["Water Complaint","Water Complaint"],["Water Application","Water Application"],["Appointment Booking","Appointment"],["Submit a Complaint","Submit a Complaint"]],
assistant:"Hello! Welcome to Enewari City Administration. Ask me about our public services. For example: “How do I submit a water complaint?”"
}
};
function apply(lang){
const x=t[lang]||t.am;document.documentElement.lang=lang;
const select=$("#siteLanguage");if(select)select.value=lang;
$$('#mainNav a').forEach((el,i)=>{if(x.nav[i])el.textContent=x.nav[i];});
const title=$('.hero-copy h1');if(title)title.textContent=x.heroTitle;
const heroText=$('.hero-copy p');if(heroText)heroText.textContent=x.heroText;
const heroCta=$('.hero-copy .button');if(heroCta)heroCta.textContent=x.heroCta;
const intro=$('#about');if(intro){const e=intro.querySelector('.eyebrow');if(e)e.textContent=x.introEyebrow;const h=intro.querySelector('h2');if(h)h.textContent=x.introTitle;const p=intro.querySelector('.section-heading>p');if(p)p.textContent=x.introText;const b=intro.querySelector('.intro-strip b');if(b)b.textContent=x.stripTitle;const sp=intro.querySelector('.intro-strip p');if(sp)sp.textContent=x.stripText;}
const services=$('#services');if(services){const e=services.querySelector('.eyebrow');if(e)e.textContent=x.servicesEyebrow;const h=services.querySelector('h2');if(h)h.textContent=x.servicesTitle;const p=services.querySelector('.section-heading>p');if(p)p.textContent=x.servicesText;}
$$('.service-card[data-service]').forEach(card=>{const a=x.cards[card.dataset.service];if(!a)return;const b=card.querySelector('b'),small=card.querySelector('small'),p=card.querySelector('p'),action=card.querySelector('.card-action');if(b)b.textContent=a[0];if(small)small.textContent=a[1];if(p)p.textContent=a[2];if(action)action.textContent=a[3];});
$$('.quick-links>a').forEach((a,i)=>{const b=a.querySelector('b'),small=a.querySelector('small');if(x.quick[i]){if(b)b.textContent=x.quick[i][0];if(small)small.textContent=x.quick[i][1];}});
const reports=$('#reports');if(reports){const e=reports.querySelector('.eyebrow'),h=reports.querySelector('h2'),p=reports.querySelector('.section-heading>p'),b=reports.querySelector('.performance b'),s=reports.querySelector('.performance small');if(e)e.textContent=x.reportsEyebrow;if(h)h.textContent=x.reportsTitle;if(p)p.textContent=x.reportsText;if(b)b.textContent=x.reportsNotice;if(s)s.textContent=x.reportsSub;}
const contact=$('#contact');if(contact){const e=contact.querySelector('.eyebrow'),h=contact.querySelector('h2'),p=contact.querySelector('p'),a=contact.querySelector('a.button');if(e)e.textContent=x.contactEyebrow;if(h)h.textContent=x.contactTitle;if(p)p.textContent=x.contactText;if(a)a.textContent=x.emailCta;}
const welcome=$('#assistantMessages .assistant-message.bot');if(welcome)welcome.textContent=x.assistant;
const back=$('#backToServices');if(back)back.textContent=lang==='en'?'← Back to services':'← ወደ አገልግሎቶች ተመለስ';
try{localStorage.setItem('ekaSiteLanguage',lang);}catch(_){}
}
const select=$('#siteLanguage');
if(select){let initial='am';try{initial=localStorage.getItem('ekaSiteLanguage')==='en'?'en':'am';}catch(_){}select.addEventListener('change',()=>apply(select.value));apply(initial);}
})();
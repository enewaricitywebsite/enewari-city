// Save the successfully received public application into the admin database.
async function saveEkaSubmissionToNeon(payload){
 const {createClient}=await import("https://esm.sh/@neon/neon-js");
 const client=createClient("https://ep-square-haze-awkf06s9.c-12.us-east-1.aws.neon.tech/enewari_city",{auth:{allowAnonymous:true}});
 let authResult=null;
 if(typeof client.auth?.getAnonymousToken==="function")authResult=await client.auth.getAnonymousToken();
 let token=typeof authResult==="string"?authResult:(authResult?.data?.token||authResult?.token||authResult?.data?.access_token);
 if(!token&&typeof client.auth?.token==="function"){
  authResult=await client.auth.token();
  token=authResult?.data?.token||authResult?.token;
 }
 if(!token)throw new Error("Could not establish a secure submission session.");
 const result=await client.from("user_submissions").insert(payload).select("id");
 if(result.error)throw new Error(result.error.message||"Admin database sync failed.");
 if(!result.data||!result.data.length)throw new Error("Admin database did not confirm the submission.");
 return result.data[0];
}

const services={
 institutions:{icon:'▦',title:'የተቋማት መመሪያ',en:'Institutions Directory',desc:'የከተማው የመንግሥት ተቋማት አድራሻ፣ የሥራ ሰዓትና የእውቂያ መረጃ ለማግኘት ይህን ክፍል ይጠቀሙ።',fields:['የሚፈልጉት ተቋም','የጥያቄው ዓይነት']},
 vital:{icon:'♡',title:'ወሳኝ ኩነት ምዝገባ',en:'Vital Events Registration',desc:'የልደት፣ የጋብቻ፣ የሞትና ሌሎች ወሳኝ ኩነቶች ምዝገባ ጥያቄ ያቅርቡ።',fields:['የኩነት ዓይነት','የኩነቱ ቀን']},
 appointment:{icon:'▣',title:'ቀጠሮ ማስያዣ',en:'Appointment Booking',desc:'ለሚፈልጉት አገልግሎት ቀንና ሰዓት በመጠቆም ቀጠሮ ይጠይቁ።',fields:['የሚፈልጉት ቢሮ/ተቋም','የቀጠሮ ቀን','የቀጠሮ ሰዓት']},
 payments:{icon:'▤',title:'ክፍያዎችና ደረሰኞች',en:'Payments & Receipts',desc:'የክፍያ ማረጋገጫ፣ ደረሰኝ ወይም የክፍያ መረጃ ጥያቄ ያቅርቡ።',fields:['የክፍያ ዓይነት','የደረሰኝ ቁጥር']},
 housemap:{icon:'⌂',title:'የቤት ካርታ አገልግሎት',en:'House Map Application',desc:'የቤት ካርታ ለማውጣት ወይም ለማስተካከል ማመልከቻ ያስገቡ።',fields:['የአገልግሎት ዓይነት','የቤት/ይዞታ ኮድ','ቀበሌ/አካባቢ']},
 property:{icon:'⇄',title:'የንብረት ማስተላለፍ',en:'Property Transfer',desc:'የንብረት ማስተላለፍ ሂደት ለመጀመር መረጃዎንና የሚያስፈልጉ ሰነዶችን ያቅርቡ።',fields:['የንብረት መለያ ቁጥር','የማስተላለፍ ምክንያት']},
 job:{icon:'▣',title:'የሥራ ፈላጊ ምዝገባ',en:'Job Seeker Registration',desc:'የሥራ ፈላጊ መረጃዎን ያስመዝግቡ፤ የትምህርትና የሙያ መረጃዎን ያቅርቡ።',fields:['የትምህርት ደረጃ','የሙያ ዘርፍ','የሥራ ልምድ']},
 residence:{icon:'⌖',title:'የነዋሪነት ምዝገባና መልቀቂያ',en:'Residence Registration & Clearance',desc:'የነዋሪነት ምዝገባ፣ ማረጋገጫ ወይም መልቀቂያ ለመጠየቅ ቅጹን ይሙሉ።',fields:['የጥያቄ ዓይነት','ቀበሌ/አካባቢ','የመኖሪያ አድራሻ']},
 complaint:{icon:'✉',title:'አጠቃላይ ቅሬታ ማቅረቢያ',en:'General Complaint',desc:'ያጋጠምዎትን የአገልግሎት ችግር በዝርዝር ያቅርቡ።',fields:['የቅሬታ ዘርፍ','የቅሬታው ቦታ']},
 'water-complaint':{icon:'💧',title:'የውሃ አገልግሎት ቅሬታ',en:'Water Service Complaint',desc:'የውሃ መቋረጥ፣ የቧንቧ ፍሳሽ፣ የውሃ ጥራት ወይም የሂሳብ ችግር ለማሳወቅ ይጠቀሙ።',fields:['የቅሬታ ዓይነት','የደንበኛ ቁጥር (ካለ)','የችግሩ ቦታ']},
 'water-application':{icon:'🚰',title:'የውሃ አገልግሎት ማመልከቻ',en:'Water Service Application',desc:'አዲስ የውሃ ግንኙነት፣ የቆጣሪ ጥያቄ ወይም የአገልግሎት ለውጥ ማመልከቻ ያስገቡ።',fields:['የማመልከቻ ዓይነት','የንብረት/ደንበኛ ቁጥር (ካለ)','የአገልግሎት አድራሻ']},
 mayor:{icon:'♙',title:'የከንቲባ ቢሮ አገልግሎት',en:"Mayor's Office Services",desc:'ለከንቲባ ቢሮ የስብሰባ ቀጠሮ፣ የጥያቄ ደብዳቤ ወይም የሕዝብ ጉዳይ ማመልከቻ ያቅርቡ።',fields:['የጥያቄ ዓይነት','የጥያቄው ርዕስ']}
};
const grid=document.getElementById('serviceGrid'),detail=document.getElementById('serviceDetail'),detailContent=document.getElementById('detailContent');
const menu=document.getElementById('menuToggle'),nav=document.getElementById('mainNav');menu.addEventListener('click',()=>{nav.classList.toggle('open');menu.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
function fieldMarkup(label,index){const type=/ቀን/.test(label)?'date':'text';if(/ዓይነት/.test(label)){let opts=label.includes('ቅሬታ')?['የውሃ መቋረጥ','የቧንቧ ፍሳሽ','የውሃ ጥራት','የሂሳብ ችግር','ሌላ']:label.includes('ኩነት')?['ልደት','ጋብቻ','ሞት','ሌላ']:label.includes('ምዝገባ')?['የነዋሪነት ምዝገባ','የነዋሪነት ማረጋገጫ','የነዋሪነት መልቀቂያ']:['አዲስ አገልግሎት','ማሻሻያ','ማረጋገጫ','ሌላ'];return `<label>${label}<select name="extra${index}" required><option value="">ይምረጡ</option>${opts.map(x=>`<option>${x}</option>`).join('')}</select></label>`}return `<label>${label}<input name="extra${index}" type="${type}" ${type==='date'?'':'placeholder="'+label+'"'} required></label>`}
const EKA_RECEIPT_API='https://br-orange-darkness-awm2ak5f-ekaapi.compute.c-12.us-east-1.aws.neon.tech/';
function renderPaymentService(s,addHistory){
 detailContent.innerHTML=`<div class="detail-hero"><span class="detail-icon">${s.icon}</span><div><h2>${s.title}</h2><p>${s.en}</p></div></div>
 <div class="detail-layout"><aside class="detail-info"><h3>ስለ ክፍያ ደረሰኝ ማስገቢያ</h3><p>ክፍያ ከፈጸሙ በኋላ የክፍያ መረጃዎንና ደረሰኙን እዚህ ያስገቡ።</p><h3>አስፈላጊ ማስታወሻ</h3><ul><li>የክፍያ መንገድዎን ይምረጡ።</li><li>የግብይት ማጣቀሻ ቁጥሩን በትክክል ያስገቡ።</li><li>የደረሰኝ ፎቶ ወይም PDF ያያይዙ።</li></ul><div class="secure-note">⚠️ ይህ ቅጽ ደረሰኝን ለማስገባት ብቻ ነው። ክፍያው አይፈጽምም፤ የተላከው ደረሰኝም በቢሮው እስኪረጋገጥ ድረስ ክፍያ እንደተረጋገጠ አይቆጠርም።</div></aside>
 <form class="application-form" id="receiptForm"><h3>የክፍያ ደረሰኝ ማስገቢያ ቅጽ</h3><label>የEKA ማመልከቻ ቁጥር <span class="required">*</span><input name="applicationId" required maxlength="60" placeholder="EKA-YYYYMMDD-XXXXXXXX"></label>
 <label>የአገልግሎት ዓይነት <span class="required">*</span><select name="applicationType" required><option value="">ይምረጡ</option><option>ወሳኝ ኩነት ምዝገባ</option><option>የቤት ካርታ አገልግሎት</option><option>የንብረት ማስተላለፍ</option><option>ሌላ አገልግሎት</option></select></label>
 <div class="form-grid"><label>የከፈሉበት መንገድ <span class="required">*</span><select name="paymentMethod" required><option value="">ይምረጡ</option><option value="Telebirr">Telebirr</option><option value="CBE">CBE</option></select></label><label>የግብይት ማጣቀሻ ቁጥር <span class="required">*</span><input name="transactionId" required maxlength="100" placeholder="የክፍያ ማጣቀሻ ቁጥር"></label>
 <label>የአመልካች ስም (አማራጭ)<input name="applicantName" maxlength="120" autocomplete="name" placeholder="ሙሉ ስም"></label><label>ስልክ ቁጥር (አማራጭ)<input name="phone" type="tel" maxlength="20" placeholder="09XXXXXXXX"></label></div>
 <label>የክፍያ ደረሰኝ (JPG, PNG, WEBP ወይም PDF) <span class="required">*</span><input name="receiptFile" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" required><small class="upload-hint">ፋይሉ ከ4MB መብለጥ የለበትም።</small></label>
 <button class="button form-submit" type="submit">ደረሰኙን አስገባ　➜</button><p class="form-status" id="receiptStatus" aria-live="polite"></p></form></div>`;
 detail.scrollIntoView({behavior:'smooth',block:'start'});
 if(addHistory)history.pushState({service:'payments'},'','#service-payments');
 document.getElementById('receiptForm').addEventListener('submit',submitReceipt);
}
async function submitReceipt(e){
 e.preventDefault();
 const form=e.currentTarget;if(!form.reportValidity())return;
 const status=form.querySelector('.form-status'),button=form.querySelector('button[type="submit"]'),file=form.elements.receiptFile.files[0];
 if(!form.elements.applicationId.value.trim()){status.textContent='እባክዎ የEKA ማመልከቻ ቁጥርዎን ያስገቡ።';status.style.color='#b33';return;}
 const allowed=['image/jpeg','image/png','image/webp','application/pdf'];
 if(!file||!allowed.includes(file.type)){status.textContent='እባክዎ JPG, PNG, WEBP ወይም PDF ፋይል ይምረጡ።';status.style.color='#b33';return;}
 if(file.size>4*1024*1024){status.textContent='ፋይሉ ከ4MB በላይ ነው። እባክዎ ትንሽ ፋይል ይምረጡ።';status.style.color='#b33';return;}
 button.disabled=true;status.style.color='#0757a6';status.textContent='ደረሰኙ እየተላከ ነው…';
 try{
  const base64=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]||'');reader.onerror=()=>reject(new Error('ፋይሉን ማንበብ አልተቻለም።'));reader.readAsDataURL(file);});
  const payload={action:'receipt',applicationId:form.elements.applicationId.value.trim(),applicationType:form.elements.applicationType?.value||'',applicantName:form.elements.applicantName?.value.trim()||'',phone:form.elements.phone?.value.trim()||'',paymentMethod:form.elements.paymentMethod.value,transactionId:form.elements.transactionId.value.trim(),fileBase64:base64,mimeType:file.type,fileName:file.name};
  const response=await fetch(EKA_RECEIPT_API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)});
  const data=await response.json();
  if(!response.ok||!data.success)throw new Error(data.message||data.error||'ማስገባቱ አልተሳካም።');
  status.textContent='ደረሰኙ ከEKA ቁጥር '+data.applicationId+' ጋር ተቀብለናል። ክፍያው በቢሮው እስኪረጋገጥ ይጠብቁ።';status.style.color='#087a4b';form.reset();
 }catch(error){status.textContent='ማስገባት አልተሳካም፦ '+(error.message||'እባክዎ እንደገና ይሞክሩ።');status.style.color='#b33';}
 finally{button.disabled=false;}
}
function embeddedPaymentMarkup(s){return `<section class="payment-section"><div class="payment-heading"><span class="eyebrow blue-eyebrow">SECURE PAYMENT RECEIPT</span><h3>የክፍያ መረጃና ደረሰኝ</h3><p>የአገልግሎት ቅጹን ከሞሉ በኋላ ክፍያውን ፈጽመው የደረሰኝ መረጃውን እዚህ ያስገቡ።</p></div><form class="application-form embedded-receipt-form" id="receiptForm"><input type="hidden" name="applicationType" value="${s.title}"><label>የEKA ማመልከቻ ቁጥር <span class="required">*</span><input name="applicationId" required maxlength="60" placeholder="EKA-YYYYMMDD-XXXXXXXX"></label><div class="form-grid"><label>የከፈሉበት መንገድ <span class="required">*</span><select name="paymentMethod" required><option value="">ይምረጡ</option><option value="Telebirr">Telebirr</option><option value="CBE">CBE</option></select></label><label>የግብይት ማጣቀሻ ቁጥር <span class="required">*</span><input name="transactionId" required maxlength="100" placeholder="የክፍያ ማጣቀሻ ቁጥር"></label><label>የአመልካች ስም (አማራጭ)<input name="applicantName" maxlength="120" autocomplete="name" placeholder="ሙሉ ስም"></label><label>ስልክ ቁጥር (አማራጭ)<input name="phone" type="tel" maxlength="20" placeholder="09XXXXXXXX"></label></div><label>የክፍያ ደረሰኝ (JPG, PNG, WEBP ወይም PDF) <span class="required">*</span><input name="receiptFile" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" required><small class="upload-hint">ፋይሉ ከ4MB መብለጥ የለበትም።</small></label><div class="secure-note">⚠️ ይህ ደረሰኝን ለማስገባት ብቻ ነው። ክፍያው በቢሮው እስኪረጋገጥ ድረስ እንደተከፈለ አይቆጠርም።</div><button class="button form-submit" type="submit">የክፍያ ደረሰኙን አስገባ　➜</button><p class="form-status" aria-live="polite"></p></form></section>`;}
function renderVitalService(s,addHistory){
 detailContent.innerHTML=`<div class="detail-hero"><span class="detail-icon">${s.icon}</span><div><h2>${s.title}</h2><p>${s.en}</p></div></div>
 <div class="detail-layout vital-layout">
 <aside class="detail-info"><h3>ስለ ወሳኝ ኩነት ምዝገባ</h3><p>ይህ ቅጽ የወሳኝ ኩነት መረጃን በጽሑፍ ለማስገባት የተዘጋጀ ነው። በተለይ የተመዘገበውን ሰው፣ የኩነቱን ቀንና ቦታ እንዲሁም የወላጆችን መረጃ ይሙሉ።</p><h3>አስፈላጊ ማስታወሻ</h3><ul><li>በሁሉም ቦታ ትክክለኛ መረጃ ያስገቡ።</li><li>በ* የተመለከቱት መስኮች የግድ ናቸው።</li><li>የEKA ቁጥርዎን ከተመዘገበ በኋላ ያስቀምጡ።</li></ul><div class="secure-note">ይህ የመረጃ ማስገቢያ ቅጽ ነው። የሕጋዊ ምዝገባ ውሳኔና የሰርተፊኬት አሰጣጥ በሚመለከተው የመንግሥት ቢሮ ይከናወናል።</div></aside>
 <form class="application-form vital-form" id="applicationForm">
 <div class="vital-form-heading"><span>OFFICIAL SERVICE APPLICATION</span><h3>የወሳኝ ኩነት ምዝገባ ማመልከቻ ቅጽ</h3><p>እባክዎ የሚከተሉትን መረጃዎች በጥንቃቄ ይሙሉ።</p></div>
 <section class="vital-form-section"><h4><span>01</span> የኩነቱ አይነትና የተመዘገበው ሰው መረጃ</h4><div class="form-grid">
 <label>የኩነት ዓይነት <span class="required">*</span><select name="eventType" required><option value="">ይምረጡ</option><option>ልደት</option><option>ጋብቻ</option><option>ሞት</option><option>ሌላ ወሳኝ ኩነት</option></select></label>
 <label>የተመዘገበው ሰው ሙሉ ስም (ከነአያት) <span class="required">*</span><input name="fullName" required autocomplete="name" placeholder="ሙሉ ስም"></label>
 <label>ጾታ <span class="required">*</span><select name="childSex" required><option value="">ይምረጡ</option><option>ወንድ</option><option>ሴት</option></select></label>
 <label>የኩነቱ ቦታ <span class="required">*</span><input name="birthPlace" required placeholder="ከተማ / ቀበሌ / ቦታ"></label>
 </div></section>
 <section class="vital-form-section"><h4><span>02</span> የኩነቱ ቀን</h4><div class="form-grid three-fields">
 <label>ወር <span class="required">*</span><input name="birthMonth" required placeholder="ወር"></label>
 <label>ቀን <span class="required">*</span><input name="birthDay" required inputmode="numeric" placeholder="ቀን"></label>
 <label>ዓ.ም <span class="required">*</span><input name="birthYear" required inputmode="numeric" placeholder="ዓ.ም"></label>
 </div></section>
 <section class="vital-form-section"><h4><span>03</span> የአባት መረጃ</h4><div class="form-grid">
 <label>የአባት ሙሉ ስም (ከነአያት) <input name="fatherName" placeholder="የአባት ሙሉ ስም"></label>
 <label>የአባት የትውልድ ወር<input name="fatherBirthMonth" placeholder="ወር"></label>
 <label>የአባት የትውልድ ቀን<input name="fatherBirthDay" placeholder="ቀን" inputmode="numeric"></label>
 <label>የአባት የትውልድ ዓ.ም<input name="fatherBirthYear" placeholder="ዓ.ም" inputmode="numeric"></label>
 <label>የአባት ዜግነት<input name="fatherNationality"></label>
 <label>የአባት የትምህርት ሁኔታ<input name="fatherEducation"></label>
 <label>የአባት ሥራ<input name="fatherOccupation"></label>
 <label>የአባት አድራሻ<input name="fatherAddress"></label>
 </div></section>
 <section class="vital-form-section"><h4><span>04</span> የእናት መረጃ</h4><div class="form-grid">
 <label>የእናት ሙሉ ስም (ከነአያት) <input name="motherName" placeholder="የእናት ሙሉ ስም"></label>
 <label>የእናት የትውልድ ወር<input name="motherBirthMonth" placeholder="ወር"></label>
 <label>የእናት የትውልድ ቀን<input name="motherBirthDay" placeholder="ቀን" inputmode="numeric"></label>
 <label>የእናት የትውልድ ዓ.ም<input name="motherBirthYear" placeholder="ዓ.ም" inputmode="numeric"></label>
 <label>የእናት ዜግነት<input name="motherNationality"></label>
 <label>የእናት የትምህርት ሁኔታ<input name="motherEducation"></label>
 <label>የእናት ሥራ<input name="motherOccupation"></label>
 <label>የእናት አድራሻ<input name="motherAddress"></label>
 </div></section>
 <section class="vital-form-section"><h4><span>05</span> የአመልካች እውቂያ መረጃ</h4><div class="form-grid">
 <label>የአመልካች ሙሉ ስም <span class="required">*</span><input name="applicantName" required placeholder="የአመልካች ስም"></label>
 <label>ስልክ ቁጥር <span class="required">*</span><input name="phone" type="tel" required placeholder="09XXXXXXXX"></label>
 <label>ኢሜይል (ካለ)<input name="email" type="email" placeholder="name@example.com"></label>
 </div></section>
 <section class="vital-form-section"><h4><span>06</span> የሚያስፈልጉ ሰነዶችና ፎቶ</h4><div class="form-grid">
 <label>የመታወቂያ ሰነድ (JPG, PNG ወይም PDF) <span class="required">*</span><input name="identityFile" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" required><small class="upload-hint">ከ2MB ያልበለጠ</small></label>
 <label>የአመልካች ፎቶ (JPG ወይም PNG) <span class="required">*</span><input name="personPhoto" type="file" accept="image/jpeg,image/png,image/webp" required><small class="upload-hint">ከ2MB ያልበለጠ</small></label>
 </div></section>
 <label>ተጨማሪ ማብራሪያ<textarea name="description" placeholder="ተጨማሪ መረጃ ካለ ይጻፉ"></textarea></label>
 <button class="button form-submit" type="submit">ማመልከቻውን አስገባ　➜</button><p class="form-status" aria-live="polite"></p></form>${embeddedPaymentMarkup(s)}</div>`;
 detail.scrollIntoView({behavior:'smooth',block:'start'});
 if(addHistory)history.pushState({service:'vital'},'','#service-vital');
 document.getElementById('applicationForm').addEventListener('submit',submitDemo);
 const receiptForm=document.getElementById('receiptForm');if(receiptForm)receiptForm.addEventListener('submit',submitReceipt);
}


const institutionDirectory=[
 {name:'ከንቲባ ፅ/ቤት',category:'አመራርና መልካም አስተዳደር',mission:'የከተማውን አጠቃላይ የልማት፣ የመልካም አስተዳደርና የሰላም ሥራዎች መምራት፣ ተቋማትን ማቀናጀትና የሕዝብ ቅሬታዎችን ማስተናገድ።',sectors:[{title:'የሥራ አስፈፃሚ አመራርና ቅንጅት',items:['የካቢኔ ስብሰባዎችን ማዘጋጀት፣ ውሳኔዎችን ማስተላለፍና አፈፃፀማቸውን መከታተል','የሴክተር ቢሮዎችና የክፍለ ከተሞች/ቀበሌዎች ሥራ ማቀናጀትና መደገፍ','የስትራቴጂክና ዓመታዊ ዕቅዶችን መገምገም፣ ከክልል፣ ከፌዴራልና ከአጋር አካላት ጋር መተባበር']},{title:'የሕዝብ ቅሬታና መልካም አስተዳደር',items:['በመንግሥት አገልግሎት ላይ የሚቀርቡ ቅሬታዎችንና አቤቱታዎችን መቀበልና መመርመር','ለሚመለከታቸው ተቋማት የማስተካከያ እርምጃ እንዲወሰድ ማስተባበር','የሕዝብ ውይይትና የግብረ መልስ መድረኮችን ማዘጋጀት']},{title:'ሕዝብ ግንኙነትና ኮሙኒኬሽን',items:['የከተማውን ውሳኔዎች፣ መመሪያዎችና የልማት ሥራዎች ለሕዝብ ማሳወቅ','የይፋዊ ጉብኝቶች፣ ጋዜጣዊ መግለጫዎችና ፕሮቶኮል ሥነ ሥርዓቶችን ማስተባበር']}],services:['የአመራርና የተቋማት ቅንጅት ጥያቄዎች','የሕዝብ ቅሬታና አቤቱታ ማቅረብ','የከተማው ይፋዊ መረጃ መጠየቅ']},
 {name:'ከተማና መሰረተ-ልማት ፅ/ቤት',category:'ከተማ ፕላንና መሠረተ ልማት',mission:'የከተማዋን ዕድገት በፕላን መምራት፣ መሠረተ ልማቶችን ማስፋፋት፣ ውበትና ፅዳትን መጠበቅ።',sectors:[{title:'የከተማ ፕላን',items:['መሪ ፕላን፣ መዋቅራዊ ፕላንና የአካባቢ ልማት ፕላን ማዘጋጀትና ማሻሻል','የፕላን ስምምነትና የመሬት አጠቃቀም ማረጋገጫ መስጠት','ግንባታና የመሬት አጠቃቀም ከፀደቀው ፕላን ጋር መጣጣሙን መከታተል']},{title:'መሠረተ ልማት ዝርጋታና ጥገና',items:['የኮብልስቶን፣ ጠጠርና አስፋልት መንገዶችን መገንባትና መጠገን','የጎርፍ መውረጃ ቦዮችንና ድልድዮችን መገንባትና መጠገን','የመንገድ ዳር መብራቶችን መዘርጋትና መጠገን']},{title:'የከተማ ውበት፣ አረንጓዴ ልማትና ፅዳት',items:['ፓርኮችንና አረንጓዴ ቦታዎችን ማልማትና መንከባከብ','ደረቅ ቆሻሻን ማሰባሰብ፣ ማጓጓዝና ማስወገድ','የሕዝብ መፀዳጃ ቤቶችንና የቄራ አገልግሎቶችን በንፅህና ማስተዳደር']}],services:['የከተማ ፕላንና የመሬት አጠቃቀም ጥያቄ','የመንገድ፣ ድልድይ፣ ቦይና መብራት ጥገና ጥያቄ','የቆሻሻ፣ ፓርክና የከተማ ፅዳት ጉዳዮች']},
 {name:'ኮንስትራክሽን ፅ/ቤት',category:'ከተማ ፕላንና መሠረተ ልማት',mission:'የግልና የመንግሥት ግንባታዎች በፀደቀ ዲዛይን፣ በደረጃና በጥራት እንዲከናወኑ መቆጣጠር።',sectors:[{title:'የግንባታ ፈቃድና ዲዛይን ምርመራ',items:['የመኖሪያ፣ የንግድ፣ የኢንዱስትሪና የተቋማት ዲዛይን መመርመር','አዲስ፣ የማስፋፊያ፣ የዕድሳትና የማፍረሻ ፈቃድ መስጠት','የፈቃድ እድሳትና የዲዛይን ለውጥ ጥያቄዎችን መገምገም']},{title:'የግንባታ ቁጥጥርና የመጠቀሚያ ፈቃድ',items:['ግንባታዎች በፀደቀው ዲዛይንና ፈቃድ መሠረት መከናወናቸውን መቆጣጠር','ያለፈቃድ ግንባታና ማስፋፊያን መከላከል፣ ሕጋዊ እርምጃ መውሰድ','ለአገልግሎት ዝግጁ የሆኑ ሕንፃዎችን አረጋግጦ የመጠቀሚያ ፈቃድ መስጠት']},{title:'የመንግሥት ፕሮጀክትና ኮንትራት',items:['የጨረታ ሰነድና የዋጋ ግምት (BOQ) ማዘጋጀት','የተቋራጮችና አማካሪዎች አፈፃፀም፣ ጥራትና የክፍያ ሰርተፊኬት መከታተል','የተጠናቀቁ ፕሮጀክቶችን ጊዜያዊና የመጨረሻ ርክክብ መፈፀም']}],services:['አዲስ የግንባታ ፈቃድ','የግንባታ ማስፋፊያ፣ ዕድሳት ወይም ማፍረሻ ፈቃድ','የዲዛይን ምርመራና የመጠቀሚያ ፈቃድ']},
 {name:'መሬት ፅ/ቤት',category:'መሬትና ይዞታ አስተዳደር',mission:'የከተማ መሬትን በዘመናዊ ሥርዓት መመዝገብና ማስተዳደር፣ ሕጋዊ ዋስትና ያለው የይዞታ አገልግሎት መስጠት።',sectors:[{title:'የይዞታ አስተዳደርና ካርታ',items:['የነባርና የሊዝ ይዞታ ማረጋገጫ ካርታ/ደብተር ማዘጋጀትና መስጠት','በሽያጭ፣ በስጦታ፣ በውርስና በፍርድ ውሳኔ የይዞታ ስም ዝውውር ማከናወን','ይዞታን መቀላቀል፣ መከፋፈል፣ ወሰን ማስከበርና የጠፋ ካርታ ምትክ መስጠት']},{title:'የመሬት ዝግጅት፣ ሊዝና ካሳ',items:['ለመኖሪያ፣ ለንግድ፣ ለኢንዱስትሪና ለማኅበራዊ አገልግሎት መሬት ማዘጋጀትና በሕጋዊ ሥርዓት ማስተላለፍ','ለልማት ተነሺዎች የንብረት ካሳ ግምት ማካሄድና ተለዋጭ ቦታ ማዘጋጀት','የሊዝ ውልና ክፍያ አፈፃፀም መከታተል']},{title:'ካዳስተርና የይዞታ መረጃ',items:['የይዞታ መረጃን በካዳስተር ሥርዓት መመዝገብና የመረጃ ቋት ማደራጀት','በይዞታ ላይ የተጣሉ እግዶችን መመዝገብና ሕጋዊ ሲሆን ማንሳት','የዕዳና እግድ ሁኔታ ማረጋገጫ ለሚመለከታቸው አካላት መስጠት']}],services:['የይዞታ ካርታ/ደብተር ማውጣት ወይም ምትክ','የይዞታ ስም ዝውውር','የይዞታ መከፋፈል፣ መቀላቀልና የወሰን ማስተካከያ']},
 {name:'ኢንቨስትመንት ፅ/ቤት',category:'ኢኮኖሚ፣ ንግድና ሥራ ዕድል',mission:'የሀገር ውስጥና የውጭ ባለሀብቶችን መሳብ፣ የአንድ ማዕከል ድጋፍ መስጠትና ፕሮጀክቶች ወደ ሥራ እንዲገቡ ማገዝ።',sectors:[{title:'ማስፋፊያና ፕሮሞሽን',items:['የከተማውን የኢንቨስትመንት አማራጮችና ማበረታቻዎች ማጥናትና ማስተዋወቅ','የኢንቨስትመንት ፎረሞችና የባለሀብቶች ውይይት ማዘጋጀት']},{title:'ፈቃድና አንድ ማዕከል አገልግሎት',items:['የፕሮጀክት ፕሮፖዛል መገምገም፣ ፈቃድ መስጠት፣ ማደስና ማሻሻል','ከመሬት ፅ/ቤት ጋር በመቀናጀት የመሬት ጥያቄ ማመቻቸት','ለቀረጥ ማበረታቻ፣ ብድርና የመሠረተ ልማት ግንኙነት የድጋፍ ደብዳቤዎችን ማዘጋጀት']},{title:'የፕሮጀክት ክትትልና ድጋፍ',items:['ፈቃድ የወሰዱ ፕሮጀክቶች በውላቸው መሠረት መተግበራቸውን መከታተል','የፕሮጀክት ማነቆዎችን ለመፍታት ማስተባበርና የሕግ ተገዢነትን መከታተል']}],services:['የኢንቨስትመንት ፈቃድ አዲስ/እድሳት/ማሻሻያ','የባለሀብት የመሬት ጥያቄ ማስተባበር','የፕሮጀክት ክትትልና የድጋፍ ጥያቄ']},
 {name:'ገንዘብ ፅ/ቤት',category:'አመራርና መንግሥታዊ አስተዳደር',mission:'የከተማ አስተዳደሩን የፋይናንስ ሀብት በሕግና በግልፅነት ማስተዳደር፣ በጀትን፣ ክፍያን፣ ግዥንና ንብረትን መቆጣጠር።',sectors:[{title:'በጀት ዝግጅትና ክትትል',items:['ዓመታዊ መደበኛና ካፒታል በጀት ማዘጋጀትና ለምክር ቤት ማቅረብ','የፀደቀ በጀትን ለተቋማት ማሳወቅ፣ የበጀት ዝውውርና ተጨማሪ በጀት ጥያቄዎችን ማስተናገድ','የበጀት አጠቃቀምና የፋይናንስ አፈፃፀም ሪፖርት መከታተል']},{title:'ክፍያ፣ ሂሳብና ኦዲት',items:['የመንግሥት ሠራተኞች ደመወዝና የፕሮጀክት/ሥራ ማስኬጃ ክፍያዎችን መፈፀም','የገቢና ወጪ ሂሳብ መመዝገብና ሪፖርት ማዘጋጀት','የውስጥ ኦዲትና የፋይናንስ ቁጥጥር ማድረግ']},{title:'መንግሥታዊ ግዥና ንብረት',items:['የጋራ ግዥዎችን በግልፅ የጨረታ ሥርዓት መፈፀም','የመንግሥት ንብረትን መመዝገብ፣ መቆጣጠር፣ ማስጠገንና በሕግ መሠረት ማስወገድ']}],services:['የመንግሥት ግዥና ጨረታ መረጃ','የተቋማት በጀትና የፋይናንስ ጥያቄዎች','የክፍያና የንብረት አስተዳደር ጉዳዮች']},
 {name:'መንገድ ትራንስፖርት ፅ/ቤት',category:'ትራንስፖርትና ደህንነት',mission:'ደህንነቱ የተጠበቀና ቀልጣፋ የሕዝብ/ጭነት ትራንስፖርት ማረጋገጥና የትራፊክ አደጋን መቀነስ።',sectors:[{title:'ትራንስፖርት ስምሪትና ቁጥጥር',items:['ታክሲ፣ ባጃጅና አውቶቡስ የሕዝብ ትራንስፖርት መስመርና ስምሪት ማደራጀት','ታሪፍንና የመናኸሪያ አገልግሎትን መቆጣጠር','የትራንስፖርት ማኅበራትን ማደራጀትና አፈፃፀማቸውን መከታተል']},{title:'የተሽከርካሪና አሽከርካሪ ብቃት',items:['ዓመታዊ የተሽከርካሪ ቴክኒክ ምርመራ (ቦሎ) መቆጣጠር','የአሽከርካሪ ማሰልጠኛዎችን መቆጣጠር፣ የመንጃ ፈቃድ ፈተና፣ አዲስ ፈቃድና እድሳት ማከናወን','የተሽከርካሪ ባለቤትነት፣ ስም ዝውውርና ሰሌዳ አገልግሎት']},{title:'የመንገድ ደህንነትና ትራፊክ',items:['የትራፊክ ምልክቶችን፣ ማቋረጫዎችንና መብራቶችን መትከል/መንከባከብ','ለአሽከርካሪዎችና ለሕዝብ የመንገድ ደህንነት ግንዛቤ መስጠት']}],services:['የመንጃ ፈቃድና የተሽከርካሪ ምዝገባ','የቦሎ ምርመራና የብቃት ማረጋገጫ','የሕዝብ ትራንስፖርት መስመር፣ ታሪፍና ቅሬታ']},
 {name:'ሲቪል ሰርቪስ ፅ/ቤት',category:'አመራርና መንግሥታዊ አስተዳደር',mission:'ብቃትና ሥነ ምግባር ያለው የመንግሥት ሠራተኛ በመገንባት ፍትሃዊና ቀልጣፋ የሕዝብ አገልግሎትን ማጠናከር።',sectors:[{title:'የሰው ኃይል ስምሪትና አስተዳደር',items:['ቅጥር፣ ደረጃ እድገት፣ ዝውውርና ምደባ በሲቪል ሰርቪስ ሕግ መሠረት መከናወኑን ማረጋገጥ','የሠራተኞች የግል ማኅደርና የሰው ኃይል መረጃ ሥርዓት ማደራጀት','የሥራ መደቦች ምዘናና የመዋቅር ማሻሻያ ጥናት ማካሄድ']},{title:'የሠራተኛ መብትና ዲሲፕሊን',items:['የጡረታ፣ የዓመት ፈቃድ፣ የሕክምናና የሥራ ላይ አደጋ ጥቅማጥቅሞችን ማስከበር','የሠራተኞች የአስተዳደር ቅሬታና የዲሲፕሊን ይግባኝ መመርመር']},{title:'የለውጥና የአገልግሎት ክትትል',items:['ተቋማት የዜጎች ቻርተር መስፈርትን ማሟላታቸውን መከታተል','የአቅም ግንባታ ሥልጠናና የሥራ አፈፃፀም ምዘና ሥርዓት መምራት']}],services:['የመንግሥት ሠራተኛ የሰው ኃይል ጉዳዮች','የሠራተኛ መብትና ይግባኝ','የአገልግሎት አሰጣጥ ደረጃ ጥያቄዎች']},
 {name:'ምክር ቤት (የከተማ ምክር ቤት)',category:'አመራርና መልካም አስተዳደር',mission:'የከተማውን ነዋሪ ሕዝብ መወከል፣ ሕጎችንና ደንቦችን ማውጣት፣ ሥራ አስፈፃሚውን መቆጣጠር።',sectors:[{title:'ሕግ ማውጣትና ውሳኔ',items:['የከተማውን ደንቦችና መመሪያዎች መመርመርና ማፅደቅ','ዓመታዊ ዕቅድ፣ በጀትና በሕግ የተመደቡ ሹመቶችን መገምገም/ማፅደቅ','መደበኛና አስቸኳይ ጉባኤዎችን ማካሄድ፣ ውሳኔዎችን ይፋ ማድረግ']},{title:'ቋሚ ኮሚቴዎች ክትትልና ቁጥጥር',items:['በቋሚ ኮሚቴዎች የተቋማትን ሥራ መገምገም','የልማት ፕሮጀክቶችን ጥራትና የአገልግሎት ቅልጥፍና በመስክ መከታተል','በኦዲት ግኝቶች ላይ ተጠያቂነት መጠየቅ']},{title:'የሕዝብ ውክልናና ተሳትፎ',items:['ከመራጮች ጋር በመገናኘት ቅሬታና የልማት ፍላጎት መሰብሰብ','የሕዝብ ጥያቄዎችን ለሥራ አስፈፃሚው አካል ማቅረብና ምላሽ መከታተል']}],services:['የሕዝብ ውክልናና የመራጭ ጥያቄዎች','የምክር ቤት ውሳኔና ሕግ መረጃ','የተቋማት ክትትል ጉዳዮች']},
 {name:'ንግድና ገበያ ልማት ፅ/ቤት',category:'ኢኮኖሚ፣ ንግድና ሥራ ዕድል',mission:'ፍትሃዊና ዘመናዊ የንግድ ሥርዓት ማጠናከር፣ ገበያን ማረጋጋትና የሸማቾችን መብት ማስከበር።',sectors:[{title:'የንግድ ምዝገባና ፈቃድ',items:['አዲስ የንግድ ሥራና የንግድ ስም ምዝገባ፣ ፈቃድ መስጠት','ዓመታዊ ፈቃድ እድሳት፣ የዘርፍ ማሻሻያ፣ ምትክና ስረዛ','ለተለያዩ የንግድ ዘርፎች የብቃት ማረጋገጫ መስጠት']},{title:'ገበያ ልማትና ሸማቾች ጥበቃ',items:['የመሠረታዊ ፍጆታ ዕቃዎች አቅርቦትና ስርጭት መከታተል','የዋጋ ጥናት ማካሄድና ገበያን ለማረጋጋት መሥራት','የሚዛንና መለኪያ ትክክለኛነትን እና የምርቶች ጊዜ ገደብን መቆጣጠር']},{title:'ኢንስፔክሽንና ሕግ ማስከበር',items:['ያለ ፈቃድ ንግድ፣ ምርት መደበቅና ሕገወጥ የዋጋ ጭማሪን መቆጣጠር','በሕገወጥ ድርጊቶች ላይ በሕግ መሠረት አስተዳደራዊ እርምጃ መውሰድ']}],services:['አዲስ የንግድ ፈቃድና ምዝገባ','የንግድ ፈቃድ እድሳት/ማሻሻያ/ስረዛ','የገበያና የሸማች ቅሬታ']},
 {name:'ሥራና ክህሎት ፅ/ቤት',category:'ኢኮኖሚ፣ ንግድና ሥራ ዕድል',mission:'የሥራ ፈላጊዎችን በክህሎት ማብቃት፣ ኢንተርፕራይዞችን ማደራጀትና ዘላቂ የሥራ ዕድል መፍጠር።',sectors:[{title:'የሥራ ዕድልና ኢንተርፕራይዝ ልማት',items:['ሥራ ፈላጊዎችን መመዝገብና በማኅበር/በግል ኢንተርፕራይዝ ማደራጀት','ለጥቃቅንና አነስተኛ ኢንተርፕራይዞች የሥራና የመሸጫ ቦታ ማመቻቸት','የብድር፣ የሂሳብ አያያዝና የገበያ ትስስር ድጋፍ ማመቻቸት']},{title:'ክህሎት ሥልጠናና ሥራ ስምሪት',items:['የሥራ ፈጠራ፣ የንግድ ዕቅድና የቴክኒክ/ሙያ ሥልጠና መስጠት','የሥራ አገናኝ ኤጀንሲዎችን መቆጣጠርና የሥራ ስምሪት ማገዝ']},{title:'የአሰሪና ሠራተኛ ጉዳይ',items:['በአሰሪና ሠራተኛ መካከል የሚነሱ የሥራ ክርክሮችን ማስታረቅ/መፍታት','የሥራ ቦታ ደህንነትና ጤና ቁጥጥር ማካሄድ']}],services:['የሥራ ፈላጊ ምዝገባና የሥራ ማገናኘት','የቴክኒክና ሙያ ሥልጠና','የኢንተርፕራይዝ ድጋፍና የሥራ ክርክር']},
 {name:'ገቢዎች ፅ/ቤት',category:'ኢኮኖሚ፣ ንግድና ሥራ ዕድል',mission:'የከተማዋን ገቢ በፍትሃዊነትና በብቃት መሰብሰብ፣ የታክስ ሕግ ተገዢነትን ማሳደግ።',sectors:[{title:'የታክስ ከፋይ ምዝገባና አገልግሎት',items:['የግብር ከፋይ መለያ ቁጥር (TIN)ና የተጨማሪ እሴት ታክስ (VAT) ምዝገባ','የግብር ከፋይ መረጃ ማዘመንና የታክስ ክሊራንስ መስጠት','ስለ ታክስ ሕግና አሠራር ምክርና ግንዛቤ መስጠት']},{title:'ግብር አወሳሰን፣ አሰባሰብና ኦዲት',items:['በሰነድና በግምት መሠረት ግብር መወሰንና መሰብሰብ','የግብር ከፋዮችን የሂሳብ መዝገብ መመርመርና የታክስ ኦዲት ማካሄድ','የሥራ ግብር፣ የኪራይ ገቢና ሌሎች የማዘጋጃ ቤት ገቢዎችን መሰብሰብ']},{title:'የታክስ ሕግ ማስከበር',items:['የካሽ ሬጂስተር አጠቃቀምንና ደረሰኝ አሰጣጥን መቆጣጠር','ውዝፍ የግብር እዳን መከታተልና በሕግ መሠረት ማስከፈል']}],services:['TIN/VAT ምዝገባና መረጃ ማዘመን','የግብር ክሊራንስና የግብር ክፍያ','የግብር ግምት፣ ኦዲትና ቅሬታ']},
 {name:'ወጣት፣ ስፖርት፣ ባህልና ቱሪዝም ፅ/ቤት',category:'ማኅበራዊ ልማትና ጥበቃ',mission:'የወጣቶች ተሳትፎን ማሳደግ፣ ስፖርትን ማስፋፋት፣ የባህልና የቱሪዝም ሀብቶችን መጠበቅና ማልማት።',sectors:[{title:'ወጣቶች ተሳትፎና ስብዕና ግንባታ',items:['የወጣቶች ማዕከላትን ማደራጀትና በመዝናኛ፣ ቤተ መፃሕፍትና ሥልጠና ማጠናከር','የወጣቶች በጎ ፈቃድ ሥራና ከሱስ መከላከያ ፕሮግራሞችን ማስተባበር','የወጣት ማኅበራትን መደገፍና ተሳትፎን ማበረታታት']},{title:'ስፖርት ልማትና ውድድር',items:['የማኅበረሰብ አቀፍ ስፖርትን ማስፋፋትና ማዘውተሪያ ስፍራዎችን ማልማት','የስፖርት ክለቦችንና ፌዴሬሽኖችን መደገፍ፣ ውድድሮችን ማዘጋጀት']},{title:'ባህልና ቱሪዝም',items:['ታሪካዊ፣ ባህላዊና ተፈጥሯዊ መስህቦችንና ቅርሶችን መመዝገብና መጠበቅ','የቱሪዝም ተቋማትን ደረጃ መከታተልና ቱሪዝምን ማስተዋወቅ','የኪነ ጥበብ ክበባትና ባህላዊ ፌስቲቫሎችን ማዘጋጀት']}],services:['የወጣቶች ማዕከልና የበጎ ፈቃድ ፕሮግራም','የስፖርት ክለብና ውድድር ድጋፍ','የባህል ቅርስና ቱሪዝም ጉዳዮች']},
 {name:'ሴቶችና ሕፃናት ፅ/ቤት',category:'ማኅበራዊ ልማትና ጥበቃ',mission:'የሴቶችን እኩል ተሳትፎና ኢኮኖሚያዊ ተጠቃሚነት ማሳደግ፣ የሕፃናትን መብትና ደህንነት መጠበቅ።',sectors:[{title:'የሴቶች መብት፣ ተሳትፎና ማብቃት',items:['በፖለቲካዊ፣ ኢኮኖሚያዊና ማኅበራዊ ዘርፎች እኩል ተሳትፎን ማበረታታት','የቁጠባና ብድር ማኅበራትን በማደራጀት የሴቶችን ኢኮኖሚያዊ አቅም ማሳደግ','ፆታዊ ጥቃትንና ጎጂ ልማዶችን መከላከል፣ ለተጎጂዎች ድጋፍ ማመቻቸት']},{title:'የሕፃናት መብትና ደህንነት',items:['የሕፃናት ጉልበት ብዝበዛን፣ ሕገወጥ ዝውውርንና ጥቃትን መከላከል','ለተጋላጭ ሕፃናት ማኅበረሰብ አቀፍ ድጋፍና የትምህርት ቁሳቁስ ማመቻቸት','የሕፃናት ፓርላማና የመብት ክበባትን ማቋቋምና ማጠናከር']}],services:['የሴቶች ማብቃትና የኢኮኖሚ ድጋፍ','የጥቃት መከላከልና ለተጎጂዎች ድጋፍ','የሕፃናት ጥበቃና የተጋላጭ ሕፃናት ድጋፍ']},
 {name:'ውሃ ፅ/ቤት (ውሃና ፍሳሽ)',category:'ከተማ ፕላንና መሠረተ ልማት',mission:'ለነዋሪዎች ንፁህና በቂ የመጠጥ ውሃ ማቅረብ፣ የፍሳሽ አወጋገድ አገልግሎት መስጠት።',sectors:[{title:'የመጠጥ ውሃ አቅርቦትና ስርጭት',items:['የውሃ ምንጮችን፣ ማጠራቀሚያዎችንና የማከፋፈያ መስመሮችን ማስተዳደር','የውሃ ጥራትን በላቦራቶሪ መመርመርና ንፅህናውን መጠበቅ','ፍትሃዊ ስርጭት እንዲኖር የፈረቃ መርሃ ግብር ማዘጋጀት']},{title:'ደንበኛ፣ ቆጣሪና ክፍያ',items:['አዲስ የውሃ መስመር ጥያቄ መቀበል፣ መስመር መዘርጋትና ቆጣሪ መግጠም','ወርሃዊ ቆጣሪ ንባብ፣ የፍጆታ ሂሳብና ክፍያ ማስተናገድ','ቆጣሪ መቀየር፣ የደንበኛ ስም ዝውውርና የሂሳብ ቅሬታ መፍታት']},{title:'መስመር ጥገናና ፍሳሽ',items:['የውሃ መስመር ስብራትና ብክነትን በአስቸኳይ መጠገን','የፍሳሽ መስመሮችንና ቦዮችን መዘርጋትና መጠገን','የመፀዳጃ ቤት ፍሳሽ በማንሻ ተሽከርካሪ ማንሳት']}],services:['አዲስ የውሃ ግንኙነትና ቆጣሪ','የውሃ ቆጣሪ፣ ሂሳብና የደንበኛ ጉዳይ','የውሃ መስመር ስብራትና የፍሳሽ አገልግሎት']},
 {name:'ፖሊስ ፅ/ቤት',category:'ትራንስፖርትና ደህንነት',mission:'ሕገ መንግሥቱንና ሕግን ማስከበር፣ ወንጀልን መከላከልና መመርመር፣ የከተማዋን ሰላምና ደህንነት መጠበቅ።',sectors:[{title:'ወንጀል መከላከልና ማኅበረሰብ አቀፍ ፖሊስ',items:['በቀበሌዎችና ቀጠናዎች የእግረኛና የተሽከርካሪ ጥበቃ ማካሄድ','ማኅበረሰብ አቀፍ ፖሊስን ማጠናከርና ነዋሪዎችን ማስተባበር','የመንግሥት ተቋማትንና ሕዝባዊ ዝግጅቶችን ደህንነት መጠበቅ']},{title:'ወንጀል ምርመራና የፍትሕ ድጋፍ',items:['የወንጀል ሪፖርት መቀበል፣ የወንጀል ስፍራን መጠበቅና ምርመራ ማካሄድ','በሕግ አግባብ ማስረጃ ማሰባሰብና የምርመራ መዝገብ ለአቃቤ ሕግ ማስተላለፍ','የወንጀል ሪከርድ/የአሻራ ማረጋገጫ አገልግሎት']},{title:'ትራፊክ ፖሊስና አደጋ ቁጥጥር',items:['የመንገድ ትራፊክ ፍሰትን መቆጣጠርና መጨናነቅን መፍታት','የትራፊክ ሕግ ጥሰቶችን መቆጣጠር፣ አደጋ ሲከሰት የሕይወት አድንና ምርመራ ማከናወን']}],services:['የወንጀል ሪፖርትና የደህንነት ጥያቄ','የወንጀል ምርመራና የአሻራ ማረጋገጫ','የትራፊክ ቁጥጥርና የአደጋ ሪፖርት']}
];
function renderInstitutions(s,addHistory){
 const categories=['ሁሉም ዘርፎች',...new Set(institutionDirectory.map(x=>x.category))];
 detailContent.innerHTML=`<div class="detail-hero"><span class="detail-icon">${s.icon}</span><div><h2>${s.title}</h2><p>${s.en}</p></div></div>
 <div class="institution-directory">
 <div class="institution-intro"><span class="eyebrow blue-eyebrow">EKA • CITIZEN SERVICE GUIDE</span><h3>የእነዋሪ ከተማ 16 ተቋማት የተግባርና የአገልግሎት መመሪያ</h3><p>ይህ መመሪያ በተቋማቱ ተልዕኮ፣ በየዘርፉ የሚከናወኑ ተግባራትና ለነዋሪዎች የሚያገለግሉ ዋና ዋና ጉዳዮችን በቀላሉ ያቀርባል። ተቋሙን ይፈልጉ እና ዝርዝሩን ይክፈቱ።</p></div>
 <div class="institution-filters"><label>ተቋም ወይም አገልግሎት ፈልግ<input id="institutionSearch" type="search" placeholder="ለምሳሌ፦ የግንባታ ፈቃድ፣ የግብር ክሊራንስ፣ ውሃ..."></label><label>በዘርፍ ምረጥ<select id="institutionCategory">${categories.map((x,i)=>`<option value="${i===0?'':x}">${x}</option>`).join('')}</select></label></div>
 <p class="institution-count" id="institutionCount">16 ተቋማት</p><div class="institution-grid" id="institutionGrid"></div>
 <div class="institution-note"><b>የአገልግሎት ሂደት</b><p>ተቋሙንና የሚፈልጉትን ጉዳይ ይለዩ፤ ከተቋሙ የሚፈለጉ ማስረጃዎችን፣ ክፍያዎችንና የአገልግሎት ጊዜን በቅድሚያ ያረጋግጡ፤ ማመልከቻ ሲያቀርቡ የተቀባይነት/መከታተያ ቁጥር ካገኙ ያስቀምጡ፤ የተሰጠውን ምላሽ ይከታተሉ።</p></div>
 <div class="institution-note"><b>የዜጎች ቻርተር እና የነዋሪዎች መብት</b><p>ነዋሪዎች ግልጽ መረጃ፣ እኩልና አድልዎ የሌለበት አገልግሎት፣ በአክብሮት መስተናገድ፣ የግል መረጃ ጥበቃና ቅሬታ የማቅረብ እድል መጠየቅ ይችላሉ። ይህ አጠቃላይ መመሪያ ነው፤ የተቋሙ ይፋዊ ቻርተር እና ተፈፃሚ ሕግ የበላይ ናቸው።</p></div>
 <div class="institution-note"><b>ይህን መመሪያ ስለማሻሻል</b><p>የእያንዳንዱ ተቋም ኦፊሴላዊ ስም፣ አድራሻ፣ ስልክ፣ የሥራ ሰዓት፣ የአገልግሎት ክፍያ፣ የሚፈለጉ ሰነዶችና የማጠናቀቂያ ጊዜ ከተቋሙ ማረጋገጫ በኋላ መጨመር አለባቸው። የሰነዱ ይዘት መመሪያ ነው፤ በራሱ የፈቃድ ወይም የሕጋዊ ውሳኔ ምትክ አይደለም።</p></div>
 </div>`;
 const search=document.getElementById('institutionSearch'),category=document.getElementById('institutionCategory'),gridEl=document.getElementById('institutionGrid'),count=document.getElementById('institutionCount');
 function draw(){const q=search.value.trim().toLocaleLowerCase(),cat=category.value;const items=institutionDirectory.filter(x=>(!cat||x.category===cat)&&(!q||(x.name+' '+x.category+' '+x.mission+' '+x.sectors.map(z=>z.title+' '+z.items.join(' ')).join(' ')+' '+x.services.join(' ')).toLocaleLowerCase().includes(q)));count.textContent=items.length+' ተቋማት ተገኝተዋል';gridEl.innerHTML=items.length?items.map((x)=>`<article class="institution-card"><span class="institution-index">${String(institutionDirectory.indexOf(x)+1).padStart(2,'0')}</span><span class="institution-category">${x.category}</span><h4>${x.name}</h4><p class="institution-mission">${x.mission}</p><details class="institution-details"><summary>ተግባር፣ ሀላፊነትና አገልግሎቶችን ይመልከቱ</summary>${x.sectors.map(z=>`<section class="institution-sector"><h5>${z.title}</h5><ul>${z.items.map(t=>`<li>${t}</li>`).join('')}</ul></section>`).join('')}<section class="institution-sector institution-services"><h5>ለነዋሪዎች የሚያገለግሉ ዋና ጉዳዮች</h5><ul>${x.services.map(t=>`<li>${t}</li>`).join('')}</ul></section></details><div class="institution-contact">📍 አድራሻ፦ ከተቋሙ ይፋዊ ማረጋገጫ ይጠበቃል<br>☎ ስልክ፦ ከተቋሙ ይፋዊ ማረጋገጫ ይጠበቃል</div></article>`).join(''):'<p class="institution-empty">የፈለጉት ተቋም ወይም አገልግሎት አልተገኘም። ሌላ ቃል ይሞክሩ።</p>';}
 search.addEventListener('input',draw);category.addEventListener('change',draw);draw();
 detail.scrollIntoView({behavior:'smooth',block:'start'});if(addHistory)history.pushState({service:'institutions'},'','#service-institutions');
}
function renderService(key,addHistory=true){const s=services[key];if(!s)return;detailContent.dataset.serviceKey=key;detail.hidden=false;document.body.classList.add('service-open');if(key==='institutions'){renderInstitutions(s,addHistory);return;}if(key==='payments'){renderPaymentService(s,addHistory);return;}if(key==='vital'){renderVitalService(s,addHistory);return;}detailContent.innerHTML=`<div class="detail-hero"><span class="detail-icon">${s.icon}</span><div><h2>${s.title}</h2><p>${s.en}</p></div></div><div class="detail-layout"><aside class="detail-info"><h3>ስለ አገልግሎቱ</h3><p>${s.desc}</p><h3>ለማመልከት የሚያስፈልጉ</h3><ul><li>ትክክለኛ የግል መረጃ</li><li>የመታወቂያ ፎቶ/ስካን</li><li>የአመልካች የቅርብ ጊዜ ፎቶ</li><li>ከጉዳዩ ጋር የተያያዙ ተጨማሪ ሰነዶች (ካሉ)</li></ul><div class="secure-note">🔒 የሚያስገቡት የመታወቂያ ሰነድ፣ ፎቶና ተጨማሪ ሰነዶች ከማመልከቻው ጋር ወደ የEKA የማከማቻ ስርዓት ይላካሉ። ለማመልከቻዎ ግምገማ የሚያስፈልጉትን ፋይሎች ብቻ ያያይዙ።</div></aside><form class="application-form" id="applicationForm"><h3>የአገልግሎት ማመልከቻ ቅጽ</h3><div class="form-grid"><label>ሙሉ ስም <span class="required">*</span><input name="fullName" required autocomplete="name" placeholder="ሙሉ ስም"></label><label>ስልክ ቁጥር <span class="required">*</span><input name="phone" required type="tel" placeholder="09XXXXXXXX" pattern="[0-9+\\s-]{9,15}"></label><label>የመታወቂያ ቁጥር <span class="required">*</span><input name="idNumber" required placeholder="የመታወቂያ ቁጥር"></label><label>ኢሜይል (ካለ)<input name="email" type="email" placeholder="name@example.com"></label>${s.fields.map(fieldMarkup).join('')}</div><label>የጉዳዩ ዝርዝር <span class="required">*</span><textarea name="description" required placeholder="ጥያቄዎን በዝርዝር ይጻፉ"></textarea></label><div class="form-grid"><label>የመታወቂያ ፎቶ/ስካን <span class="required">*</span><input name="identityFile" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" required><small class="upload-hint">JPG, PNG, WEBP ወይም PDF • ከ2MB ያልበለጠ</small></label><label>የአመልካች ፎቶ <span class="required">*</span><input name="personPhoto" type="file" accept="image/jpeg,image/png,image/webp" required><small class="upload-hint">JPG, PNG ወይም WEBP • ከ2MB ያልበለጠ</small></label></div><label>ተጨማሪ ሰነድ (ካለ)<input name="extraFile" type="file" accept="image/*,.pdf"></label><button class="button form-submit" type="submit">ማመልከቻውን አስገባ　➜</button><p class="form-status" aria-live="polite"></p></form>${['vital','housemap','residence','water-application'].includes(key)?embeddedPaymentMarkup(s):''}</div>`;detail.scrollIntoView({behavior:'smooth',block:'start'});if(addHistory)history.pushState({service:key},'',`#service-${key}`);document.getElementById('applicationForm').addEventListener('submit',submitDemo);const receiptForm=document.getElementById('receiptForm');if(receiptForm)receiptForm.addEventListener('submit',submitReceipt);}
const BRAND_INITIAL_DURATION=10000;
const BRAND_NAVIGATION_DURATION=4000;
let serviceOpenTimer=null;
function showBrandTransition(onComplete,duration=BRAND_NAVIGATION_DURATION){
 const overlay=document.getElementById('brandTransition');
 if(!overlay)return;
 if(serviceOpenTimer)window.clearTimeout(serviceOpenTimer);
 overlay.classList.add('is-active');
 overlay.setAttribute('aria-hidden','false');
 serviceOpenTimer=window.setTimeout(()=>{
   overlay.classList.remove('is-active');
   overlay.setAttribute('aria-hidden','true');
   serviceOpenTimer=null;
   if(typeof onComplete==='function')onComplete();
 },duration);
}
// Show the branded animation for 10 seconds on the initial visit.
showBrandTransition(null,BRAND_INITIAL_DURATION);
function openService(key){
 if(!services[key])return;
 showBrandTransition(()=>renderService(key));
}
async function submitDemo(e){
 e.preventDefault();
 const f=e.currentTarget;
 if(!f.reportValidity())return;
 const status=f.querySelector('.form-status');
 const button=f.querySelector('button[type="submit"]');
 const fileInputs=[...f.querySelectorAll('input[type=file]')];
 const uploads={};
 let totalBytes=0;
 const allowedByName={identityFile:['image/jpeg','image/png','image/webp','application/pdf'],personPhoto:['image/jpeg','image/png','image/webp'],extraFile:['image/jpeg','image/png','image/webp','application/pdf']};
 try{
  for(const input of fileInputs){
   const file=input.files[0];if(!file)continue;
   if(file.size>2*1024*1024)throw new Error('እያንዳንዱ ፋይል ከ2MB መብለጥ የለበትም።');
   totalBytes+=file.size;
   if(totalBytes>5*1024*1024)throw new Error('የፋይሎቹ ጠቅላላ መጠን ከ5MB መብለጥ የለበትም።');
   const allowed=allowedByName[input.name]||allowedByName.extraFile;
   if(!allowed.includes(file.type))throw new Error('የፋይሉ አይነት አይፈቀድም።');
   const base64=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]||'');reader.onerror=()=>reject(new Error('ፋይሉን ማንበብ አልተቻለም።'));reader.readAsDataURL(file);});
   const key=input.name==='identityFile'?'identity':input.name==='personPhoto'?'photo':'extra';
   uploads[key]={base64:base64,mimeType:file.type,fileName:file.name};
  }
 }catch(fileError){status.textContent=fileError.message;status.style.color='#b33';return;}
 const formData={};
 f.querySelectorAll('input:not([type=file]),select,textarea').forEach(el=>{if(el.name)formData[el.name]=el.value.trim();});
 const serviceType=document.querySelector('.detail-hero h2')?.textContent.trim()||'የከተማ አገልግሎት';
 button.disabled=true;status.style.color='#0757a6';status.textContent='ማመልከቻዎና የተያያዙ ፋይሎች እየተላኩ ነው…';
 try{
  const response=await fetch(EKA_RECEIPT_API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'application',serviceType,formData,uploads})});
  const data=await response.json();
  if(!response.ok||!data.success)throw new Error(data.message||data.error||'ማመልከቻው አልተሳካም።');
  let adminSynced=false;
  try{
   const fullName=String(formData.applicantName||formData.fullName||formData.name||'').trim();
   const phone=String(formData.phone||formData.phoneNumber||formData.mobile||'').trim();
   const email=String(formData.email||'').trim();
   const detailText=JSON.stringify(formData).slice(0,5000);
   const attachmentNames=Object.values(uploads).map(file=>String(file.fileName||'').trim()).filter(Boolean).slice(0,5);
   await saveEkaSubmissionToNeon({
    tracking_code:String(data.applicationId).slice(0,60),
    service_key:String(detailContent.dataset.serviceKey||'vital').slice(0,150),
    full_name:fullName.slice(0,180),
    phone:phone?phone.slice(0,50):null,
    email:email?email.slice(0,254):null,
    subject:String(formData.eventType||formData.subject||serviceType).slice(0,200),
    message:detailText,
    attachment_keys:attachmentNames,
    status:'received',
    admin_reply:null
   });
   adminSynced=true;
  }catch(syncError){console.error('EKA admin submission sync failed:',syncError);}
  status.textContent='';
  const message=document.createElement('p');message.textContent='ማመልከቻዎ ተመዝግቧል። የEKA ቁጥርዎ፦ '+data.applicationId;message.style.color='#087a4b';message.style.fontWeight='700';status.appendChild(message);
  const reminder=document.createElement('p');reminder.textContent='የEKA ቁጥሩን ስክሪን ሹት ማድረግዎን አይርሱ።';status.appendChild(reminder);
  const syncNote=document.createElement('p');
  syncNote.textContent=adminSynced?'ማመልከቻዎ በአድሚን ፓነሉም ተመዝግቧል።':'ማስታወሻ፦ ማመልከቻዎ ተቀብሏል፣ ግን ወደ አድሚን ፓነል ማስተላለፍ አልተሳካም። የEKA ቁጥርዎን ይዘው ቢሮውን ያግኙ።';
  syncNote.style.color=adminSynced?'#087a4b':'#b45309';status.appendChild(syncNote);
  const copy=document.createElement('button');copy.type='button';copy.className='button';copy.textContent='ቁጥሩን ኮፒ አድርግ';copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(data.applicationId);copy.textContent='ተኮፒ ተደርጓል ✓';}catch(err){window.prompt('የEKA ቁጥሩን ኮፒ ያድርጉ።',data.applicationId);}});status.appendChild(copy);
  const save=document.createElement('button');save.type='button';save.className='button';save.style.marginLeft='8px';save.textContent='ቁጥሩን እንደምስል አስቀምጥ';save.addEventListener('click',()=>{const canvas=document.createElement('canvas');canvas.width=900;canvas.height=360;const ctx=canvas.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,900,360);ctx.fillStyle='#12345a';ctx.font='bold 34px sans-serif';ctx.textAlign='center';ctx.fillText('EKA SMART ASSISTANT',450,85);ctx.font='bold 48px sans-serif';ctx.fillText(data.applicationId,450,180);ctx.font='26px sans-serif';ctx.fillText('የEKA ማመልከቻ ቁጥር',450,245);ctx.font='22px sans-serif';ctx.fillText('ይህን ምስል ያስቀምጡ',450,305);const a=document.createElement('a');a.href=canvas.toDataURL('image/png');a.download=data.applicationId+'.png';a.click();});status.appendChild(save);
  f.reset();
 }catch(error){status.textContent='ማስገባት አልተሳካም፦ '+(error.message||'እባክዎ እንደገና ይሞክሩ።');status.style.color='#b33';}
 finally{button.disabled=false;}
}
grid.addEventListener('click',e=>{const card=e.target.closest('[data-service]');if(!card)return;e.preventDefault();openService(card.dataset.service)});document.querySelectorAll('[data-open]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openService(a.dataset.open)}));document.getElementById('backToServices').addEventListener('click',()=>{detail.hidden=true;document.body.classList.remove('service-open');history.replaceState({},'','#services');document.getElementById('services').scrollIntoView({behavior:'smooth'});showBrandTransition()});
window.addEventListener('popstate',()=>{const match=location.hash.match(/^#service-(.+)$/);if(match&&services[match[1]]){detail.hidden=false;document.body.classList.add('service-open');renderServiceFromHistory(match[1]);showBrandTransition();}else{detail.hidden=true;document.body.classList.remove('service-open');showBrandTransition();}});
function renderServiceFromHistory(key){renderService(key,false);}
const initialRoute=location.hash.match(/^#service-(.+)$/);if(initialRoute&&services[initialRoute[1]])openService(initialRoute[1]);



/* EKA News & Announcements — 8-card carousel, article details, local likes/comments */
(()=>{
 const ticker=document.getElementById('newsTickerTrack');
 const newsGrid=document.getElementById('newsGrid');
 const detail=document.getElementById('newsDetailPanel');
 if(!ticker||!newsGrid||!detail)return;
 const items=[
  {id:'city-development',type:'የከተማ ልማት',title:'እነዋሪን በጋራ እንገንባ',summary:'ስለ ከተማ ልማትና የሕዝብ ተሳትፎ መረጃ የሚቀርብበት ክፍል።',body:'በዚህ ክፍል የከተማው የልማት ዕቅዶች፣ የሕዝብ ተሳትፎ እና የሥራ እንቅስቃሴ ዝርዝር ይቀርባል። እውነተኛ ይፋዊ መረጃ ሲዘጋጅ እዚህ ይጨመራል።',image:'assets/mayor-office-building.jpg'},
  {id:'public-notice',type:'ይፋዊ ማስታወቂያ',title:'የሕዝብ ማስታወቂያዎች',summary:'የአስተዳደሩ ይፋዊ ማስታወቂያዎች የሚታዩበት ቦታ።',body:'አዳዲስ ይፋዊ ማስታወቂያዎች፣ የማመልከቻ ጊዜያት እና ለነዋሪዎች የሚያስፈልጉ ማሳሰቢያዎች በዚህ ክፍል ይቀርባሉ።',image:'assets/announcement.jpg'},
  {id:'service-updates',type:'የአገልግሎት መረጃ',title:'የዲጂታል አገልግሎቶች መረጃ',summary:'የከተማውን ዲጂታል አገልግሎቶች እንዴት መጠቀም እንደሚቻል።',body:'በEKA ፖርታል የሚገኙ አገልግሎቶችን ለመጠቀም ተጠቃሚዎች ተዛማጅ ካርዱን በመክፈት መመሪያውን ማንበብ ይችላሉ። ይህ ክፍል የአገልግሎት ለውጦችንና አዳዲስ መረጃዎችን ለማሳወቅ ይጠቅማል።',image:'assets/mayor-office-building.jpg'},
  {id:'community',type:'የሕዝብ ተሳትፎ',title:'የማኅበረሰብ ተሳትፎ',summary:'የነዋሪዎች ሀሳብና አስተያየት የሚሰበሰብበት ክፍል።',body:'የነዋሪዎች ሀሳብ፣ ጥያቄ እና አስተያየት ለከተማው እድገት ጠቃሚ ነው። በዚህ ክፍል የሕዝብ ውይይቶችና የተሳትፎ መረጃዎች ይቀርባሉ።',image:'assets/mayor-office-building.jpg'},
  {id:'job-opportunities',type:'የሥራ መረጃ',title:'የሥራ ዕድል ማስታወቂያዎች',summary:'የሥራ ጥሪዎችና የሥራ ፈላጊ መረጃዎች የሚቀርቡበት ቦታ።',body:'የሥራ ዕድል ማስታወቂያዎች ሲኖሩ የሥራ መደቡ፣ መስፈርቶች፣ የማመልከቻ መንገድና የመጨረሻ ቀን በዚህ ክፍል ይገለጻሉ።',image:'assets/announcement.jpg'},
  {id:'water-service',type:'የውሃ አገልግሎት',title:'የውሃ አገልግሎት ማሳሰቢያ',summary:'ከውሃ አገልግሎት ጋር የተያያዙ መረጃዎች የሚቀርቡበት ክፍል።',body:'የውሃ አገልግሎት ለውጦች፣ የጥገና ማሳሰቢያዎች ወይም ሌሎች ይፋዊ መረጃዎች ሲኖሩ በዚህ ክፍል ይታያሉ። የተረጋገጠ መረጃ ብቻ ይጨመር።',image:'assets/mayor-office-building.jpg'},
  {id:'events',type:'ዝግጅትና ስብሰባ',title:'የከተማ ዝግጅቶችና ስብሰባዎች',summary:'የሕዝብ ስብሰባና የከተማ ዝግጅት መረጃ የሚቀርብበት ቦታ።',body:'የከተማው የሕዝብ ስብሰባዎች፣ የማኅበረሰብ ውይይቶች እና የተለያዩ ዝግጅቶች ቀን፣ ቦታና የተሳትፎ መመሪያ በዚህ ክፍል ይገለጻሉ።',image:'assets/announcement.jpg'},
  {id:'development-projects',type:'የልማት ፕሮጀክት',title:'የልማት ፕሮጀክቶች መረጃ',summary:'የልማት ፕሮጀክቶች ሁኔታና መረጃ የሚቀርብበት ክፍል።',body:'በከተማው የሚከናወኑ የልማት ፕሮጀክቶች ዓላማ፣ የሥራ ደረጃና የሚጠበቀው ውጤት በዚህ ክፍል ሊቀርብ ይችላል። ትክክለኛ ዝርዝር መረጃ ከአስተዳደሩ ሲረጋገጥ ይጨመራል።',image:'assets/mayor-office-building.jpg'}
 ];
 const safe=(value)=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const readStore=(key,fallback)=>{try{const value=JSON.parse(localStorage.getItem(key)||'null');return value??fallback}catch(_){return fallback}};
 const writeStore=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch(_){/* storage may be unavailable */}};
 const tickerCard=(item)=>'<a class="news-ticker-card" href="#news" data-news-id="'+item.id+'"><span class="news-ticker-photo"><img src="'+item.image+'" alt="" loading="lazy"><img class="ticker-logo" src="assets/eka-logo.jpg" alt="EKA"></span><span class="news-ticker-copy"><span>'+safe(item.type)+'</span><b>'+safe(item.title)+'</b><small>ዝርዝሩን ይመልከቱ　↗</small></span></a>';
 const gridCard=(item)=>'<article class="news-card"><img src="'+item.image+'" alt="" loading="lazy"><div><span>'+safe(item.type)+'</span><h3>'+safe(item.title)+'</h3><p>'+safe(item.summary)+'</p><a class="news-card-open" href="#news" data-news-id="'+item.id+'">ዝርዝሩን ይመልከቱ　↗</a></div></article>';
 ticker.innerHTML=items.map(tickerCard).join('')+items.map(tickerCard).join('');
 newsGrid.innerHTML=items.map(gridCard).join('');
 const openArticle=(id)=>{
  const item=items.find(entry=>entry.id===id);if(!item)return;
  const likes=readStore('ekaNewsLikes',{}),comments=readStore('ekaNewsComments',{});
  const list=Array.isArray(comments[id])?comments[id]:[];
  const liked=!!likes[id];
  detail.innerHTML='<div class="news-detail-top"><button class="news-back-button" type="button" id="newsDetailBack">← ወደ ዜናዎች ተመለስ</button><div class="news-detail-brand"><img src="assets/eka-logo.jpg" alt="EKA"><span>ENEWARI CITY ADMINISTRATION</span></div></div><div class="news-detail-layout"><img class="news-detail-image" src="'+item.image+'" alt=""><div class="news-detail-copy"><span>'+safe(item.type)+'</span><h3>'+safe(item.title)+'</h3><p>'+safe(item.body)+'</p><div class="news-interactions"><button class="news-like-button '+(liked?'is-liked':'')+'" type="button" id="newsLikeButton" aria-pressed="'+liked+'">'+(liked?'♥ ወደድኩት':'♡ ላይክ')+' <b id="newsLikeCount">'+(Number(readStore('ekaNewsLikeCounts',{})[id])||0)+'</b></button><span class="news-comment-count">💬 '+list.length+' አስተያየት</span></div><div class="news-comments"><h4>አስተያየቶች</h4><div class="news-comment-list" id="newsCommentList">'+(list.length?list.map(entry=>'<div class="news-comment-item"><small>ጎብኚ</small>'+safe(entry.text)+'</div>').join(''):'<div class="news-comment-empty">እስካሁን አስተያየት የለም።</div>')+'</div><form class="news-comment-form" id="newsCommentForm"><textarea id="newsCommentText" maxlength="500" placeholder="አስተያየትዎን ይጻፉ..." required></textarea><button type="submit">አስተያየት ላክ</button></form></div></div></div><p class="news-demo-note">ማሳሰቢያ፦ ላይክና አስተያየቶች በዚህ መሣሪያ/አሳሽ ላይ ብቻ ይቀመጣሉ፤ ለሁሉም ተጠቃሚዎች እንዲታዩ የአገልጋይ ግንኙነት ያስፈልጋል።</p>';
  detail.hidden=false;
  document.getElementById('newsDetailBack').addEventListener('click',()=>{detail.hidden=true;newsGrid.scrollIntoView({behavior:'smooth',block:'start'})});
  document.getElementById('newsLikeButton').addEventListener('click',()=>{
   const current=readStore('ekaNewsLikes',{}),counts=readStore('ekaNewsLikeCounts',{});
   current[id]=!current[id];counts[id]=Math.max(0,(Number(counts[id])||0)+(current[id]?1:-1));
   writeStore('ekaNewsLikes',current);writeStore('ekaNewsLikeCounts',counts);
   openArticle(id);
  });
  document.getElementById('newsCommentForm').addEventListener('submit',event=>{
   event.preventDefault();const field=document.getElementById('newsCommentText'),text=field.value.trim();if(!text)return;
   const all=readStore('ekaNewsComments',{});if(!Array.isArray(all[id]))all[id]=[];
   all[id].push({text:text.slice(0,500),createdAt:new Date().toISOString()});writeStore('ekaNewsComments',all);openArticle(id);
  });
  detail.scrollIntoView({behavior:'smooth',block:'start'});
 };
 document.addEventListener('click',event=>{
  const link=event.target.closest('[data-news-id]');if(!link)return;
  event.preventDefault();openArticle(link.dataset.newsId);
 });
})();

/* EKA Smart Assistant: guided service information + optional device speech */
(()=>{
 const launcher=document.getElementById('assistantLauncher'),panel=document.getElementById('assistantPanel');
 if(!launcher||!panel)return;
 const messages=document.getElementById('assistantMessages'),form=document.getElementById('assistantForm'),input=document.getElementById('assistantQuestion');
 const lang=document.getElementById('assistantLanguage');let lastReply='',recognition=null;const conversationHistory=[];
 const guides=[
  {keys:['ውሃ','water'],title:'የውሃ አገልግሎት',reply:'የውሃ መቋረጥ፣ የቧንቧ ፍሳሽ፣ የውሃ ጥራት ወይም የሂሳብ ችግር ካለዎት “የውሃ አገልግሎት ቅሬታ” ይምረጡ። አዲስ ግንኙነት ወይም ቆጣሪ ከፈለጉ “የውሃ ማመልከቻ” ይክፈቱ።',en:'For water interruption, leaks, water quality or billing issues, open Water Service Complaint. For a new connection or meter request, open Water Service Application.',id:'water-complaint'},
  {keys:['መኖሪያ','ነዋሪ','residence','መኖሪያ ማረጋገጫ'],title:'የነዋሪነት አገልግሎት',reply:'የነዋሪነት ምዝገባ፣ ማረጋገጫ ወይም መልቀቂያ ለመጠየቅ “የነዋሪነት ምዝገባና መልቀቂያ” ካርድን ይክፈቱ። የሚፈለጉ ሰነዶችን ከቢሮው ያረጋግጡ።',en:'Open Residence Registration & Clearance to request residence registration, certification or clearance. Confirm required documents with the office.',id:'residence'},
  {keys:['ልደት','ሞት','ጋብቻ','ኩነት','birth','death','marriage'],title:'ወሳኝ ኩነት ምዝገባ',reply:'የልደት፣ የጋብቻ ወይም የሞት ምዝገባ ለመጠየቅ “ወሳኝ ኩነት ምዝገባ” ካርድን ይክፈቱ። የሚያስፈልጉ ማስረጃዎችና ጊዜ ከሚመለከተው ቢሮ ይረጋገጡ።',en:'Open Vital Events Registration for birth, marriage or death registration. Confirm required evidence and timelines with the responsible office.',id:'vital'},
  {keys:['ቀጠሮ','appointment'],title:'ቀጠሮ ማስያዣ',reply:'“ቀጠሮ ማስያዣ” ካርድን ይክፈቱ፤ የሚፈልጉትን ቢሮ፣ ቀንና ሰዓት ይምረጡ። ቀጠሮው እስኪረጋገጥ ድረስ እንደተያዘ አይቆጥሩት።',en:'Open Appointment Booking, choose the office, date and time. Do not consider the appointment confirmed until the office confirms it.',id:'appointment'},
  {keys:['ቅሬታ','complaint','ችግር','አቤቱታ'],title:'ቅሬታ ማቅረቢያ',reply:'“አጠቃላይ ቅሬታ ማቅረቢያ” ወይም ለውሃ ጉዳይ “የውሃ አገልግሎት ቅሬታ” ይምረጡ። የችግሩን ቦታ፣ ዓይነትና ዝርዝር በግልጽ ይጻፉ።',en:'Choose General Complaint, or Water Service Complaint for water issues. Clearly describe the issue, its location and details.',id:'complaint'},
  {keys:['ንብረት','ማስተላለፍ','property'],title:'የንብረት ማስተላለፍ',reply:'“የንብረት ማስተላለፍ” ካርድን ይክፈቱ። የንብረት መለያ ቁጥርና የማስተላለፍ ምክንያት ያዘጋጁ፤ የሕጋዊ ሰነዶች ዝርዝርን ከቢሮው ያረጋግጡ።',en:'Open Property Transfer. Prepare the property identifier and reason for transfer; confirm the required legal documents with the office.',id:'property'},
  {keys:['ካርታ','ቤት','house map'],title:'የቤት ካርታ',reply:'“የቤት ካርታ አገልግሎት” ካርድን ይክፈቱ። የንብረት ወይም ይዞታ ኮድና የአካባቢ መረጃ ያዘጋጁ።',en:'Open House Map Application. Prepare your property or holding code and location details.',id:'housemap'},
  {keys:['ሥራ','ስራ','ሥራ ፈላጊ','job'],title:'የሥራ ፈላጊ ምዝገባ',reply:'“የሥራ ፈላጊ ምዝገባ” ካርድን ይክፈቱ፤ የትምህርት ደረጃዎን፣ የሙያ ዘርፍዎንና የሥራ ልምድዎን ያዘጋጁ።',en:'Open Job Seeker Registration and prepare your education level, profession and work experience.',id:'job'},
  {keys:['ክፍያ','ደረሰኝ','payment','receipt'],title:'ክፍያና ደረሰኝ',reply:'“ክፍያዎችና ደረሰኞች” ካርድን ይክፈቱ። የክፍያ ዓይነትና የደረሰኝ ቁጥር ካለ ያዘጋጁ። የክፍያ መጠንን ከቢሮው ያረጋግጡ።',en:'Open Payments & Receipts. Prepare the payment type and receipt number if available. Confirm fees with the office.',id:'payments'},
  {keys:['ተቋም','ቢሮ','የቢሮ አድራሻ','አድራሻ','institution','office'],title:'የተቋማት መመሪያ',reply:'“የተቋማት መመሪያ” ክፍልን ይክፈቱ። የሚፈልጉትን ተቋም ለመፈለግ ይጠቀሙ። የተቋማት ዝርዝርና የስልክ መረጃ በኦፊሴላዊ መረጃ መሞላት አለበት።',en:'Open Institutions Directory to look for an institution. The directory and contact details need to be populated with verified official information.',id:'institutions'}
 ];
 function addMessage(text,who){const div=document.createElement('div');div.className='assistant-message '+who;div.textContent=text;messages.appendChild(div);messages.scrollTop=messages.scrollHeight;}
 async function answer(q){
  const english=lang.value==='en-US';
  const waiting=english?'Please wait…':'ትንሽ ይጠብቁ…';
  const status=document.createElement('div');status.className='assistant-message bot';status.textContent=waiting;messages.appendChild(status);messages.scrollTop=messages.scrollHeight;
  try{
   const response=await fetch('https://br-orange-darkness-awm2ak5f-ekaapi.compute.c-12.us-east-1.aws.neon.tech/',{
    method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},
    body:JSON.stringify({message:q,history:conversationHistory.slice(-12)})
   });
   if(!response.ok)throw new Error('HTTP '+response.status);
   const data=await response.json();
   if(!data.reply)throw new Error(data.error||'No reply received');
   lastReply=data.reply;conversationHistory.push({role:'user',text:q},{role:'model',text:lastReply});if(conversationHistory.length>12)conversationHistory.splice(0,conversationHistory.length-12);status.textContent=data.reply;
  }catch(error){
   const normalized=q.toLowerCase();
   const localGuide=guides.find(g=>g.keys.some(k=>normalized.includes(k.toLowerCase())));
   if(localGuide){
    lastReply=english?(localGuide.en||localGuide.reply):localGuide.reply;
    status.textContent=lastReply+(english?'\\n\\n(Offline service guide)':'\\n\\n(AI ግንኙነት ሲመለስ የበለጠ መልስ ይሰጣል።)');
   }else{
    lastReply='';
    status.textContent=english
     ?'The AI service is temporarily unavailable. Please try again later, or ask about water, residence, vital events, appointments, complaints, property, house maps, jobs, payments or institutions.'
     :'የAI አገልግሎቱ ለጊዜው አልተገናኘም። እባክዎ በኋላ እንደገና ይሞክሩ፤ ወይም ስለ ውሃ፣ ነዋሪነት፣ ወሳኝ ኩነት፣ ቀጠሮ፣ ቅሬታ፣ ንብረት፣ ቤት ካርታ፣ ሥራ፣ ክፍያ ወይም ተቋማት ይጠይቁ።';
   }
   const diagnostic=String(error&&error.message||error||'Unknown error').slice(0,220);
   console.error('EKA assistant request failed:',diagnostic);
   if(lastReply){conversationHistory.push({role:'user',text:q},{role:'model',text:lastReply});if(conversationHistory.length>12)conversationHistory.splice(0,conversationHistory.length-12);}
   console.error('EKA assistant connection error:',error);
  }
 }
 launcher.addEventListener('click',()=>{panel.hidden=!panel.hidden;launcher.setAttribute('aria-expanded',String(!panel.hidden));if(!panel.hidden)input.focus();});
 document.getElementById('assistantClose').addEventListener('click',()=>{panel.hidden=true;launcher.setAttribute('aria-expanded','false')});
 form.addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim();if(!q)return;addMessage(q,'user');input.value='';answer(q)});
 let activeAudio=null,activeAudioUrl=null;
 function browserSpeak(text){if(!('speechSynthesis'in window)){addMessage('የድምፅ ንባብ በዚህ መሣሪያ/አሳሽ አይደገፍም።','bot');return;}speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(text);utterance.lang=lang.value;utterance.rate=lang.value==='am-ET'?0.78:0.88;utterance.pitch=1.02;utterance.volume=1;const voices=speechSynthesis.getVoices();const matching=voices.filter(v=>v.lang.toLowerCase().startsWith(lang.value.slice(0,2).toLowerCase()));const female=matching.find(v=>/female|woman|zira|samantha|susan|google.*female/i.test(v.name));if(female)utterance.voice=female;else if(matching[0])utterance.voice=matching[0];speechSynthesis.speak(utterance);}
 async function speak(text){if(!text){addMessage('መጀመሪያ ጥያቄ ያቅርቡ።','bot');return;}const button=document.getElementById('assistantSpeak');button.disabled=true;button.setAttribute('aria-busy','true');try{if(activeAudio){activeAudio.pause();activeAudio=null;}if(activeAudioUrl){URL.revokeObjectURL(activeAudioUrl);activeAudioUrl=null;}const response=await fetch('https://br-orange-darkness-awm2ak5f-ekaapi.compute.c-12.us-east-1.aws.neon.tech/',{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'tts',text:text})});const data=await response.json();if(!response.ok||!data.audioBase64)throw new Error(data.error||'AI voice unavailable');const binary=atob(data.audioBase64);const bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);const blob=new Blob([bytes],{type:data.mimeType||'audio/wav'});activeAudioUrl=URL.createObjectURL(blob);activeAudio=new Audio(activeAudioUrl);await activeAudio.play();}catch(error){console.warn('EKA AI voice unavailable; using device voice:',error);addMessage(lang.value==='en-US'?'AI voice is not ready yet. Using your device voice for now.':'የAI ድምፅ ገና አልተዘጋጀም። ለጊዜው የስልኩን ድምፅ እንጠቀማለን።','bot');browserSpeak(text);}finally{button.disabled=false;button.removeAttribute('aria-busy');}}
 document.getElementById('assistantSpeak').addEventListener('click',()=>speak(lastReply));
 const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 const mic=document.getElementById('assistantMic');
 if(SpeechRecognition){recognition=new SpeechRecognition();recognition.interimResults=false;recognition.onresult=e=>{input.value=e.results[0][0].transcript;form.requestSubmit()};recognition.onerror=()=>addMessage('ድምፅን መለየት አልተቻለም። እባክዎ በጽሑፍ ይጠይቁ።','bot');mic.addEventListener('click',()=>{recognition.lang=lang.value;recognition.start()});}
 else{mic.disabled=true;mic.title='ይህ አሳሽ የድምፅ መለየትን አይደግፍም';}
})();

(()=> {
"use strict";
const root=()=>document.getElementById("detailContent");
const textMap={
"የተቋማት መመሪያ":"Institutions Directory",
"ወሳኝ ኩነት ምዝገባ":"Vital Events Registration",
"ቀጠሮ ማስያዣ":"Appointment Booking",
"ክፍያዎችና ደረሰኞች":"Payments & Receipts",
"የቤት ካርታ አገልግሎት":"House Map Service",
"የንብረት ማስተላለፍ":"Property Transfer",
"የሥራ ፈላጊ ምዝገባ":"Job Seeker Registration",
"የነዋሪነት ምዝገባና መልቀቂያ":"Residence Registration & Clearance",
"አጠቃላይ ቅሬታ ማቅረቢያ":"General Complaint",
"የውሃ አገልግሎት ቅሬታ":"Water Service Complaint",
"የውሃ አገልግሎት ማመልከቻ":"Water Service Application",
"የከንቲባ ቢሮ አገልግሎት":"Mayor's Office Services",
"የከተማው የመንግሥት ተቋማት አድራሻ፣ የሥራ ሰዓትና የእውቂያ መረጃ ለማግኘት ይህን ክፍል ይጠቀሙ።":"Use this section to find city government offices, working hours and contact information.",
"የልደት፣ የጋብቻ፣ የሞትና ሌሎች ወሳኝ ኩነቶች ምዝገባ ጥያቄ ያቅርቡ።":"Submit a request to register births, marriages, deaths and other vital events.",
"ለሚፈልጉት አገልግሎት ቀንና ሰዓት በመጠቆም ቀጠሮ ይጠይቁ።":"Request an appointment by selecting a preferred date and time for the service you need.",
"የክፍያ ማረጋገጫ፣ ደረሰኝ ወይም የክፍያ መረጃ ጥያቄ ያቅርቡ።":"Submit a payment verification, receipt or payment-information request.",
"የቤት ካርታ ለማውጣት ወይም ለማስተካከል ማመልከቻ ያስገቡ።":"Apply for a new house map or request a correction.",
"የንብረት ማስተላለፍ ሂደት ለመጀመር መረጃዎንና የሚያስፈልጉ ሰነዶችን ያቅርቡ።":"Provide your information and required documents to start a property-transfer request.",
"የሥራ ፈላጊ መረጃዎን ያስመዝግቡ፤ የትምህርትና የሙያ መረጃዎን ያቅርቡ።":"Register as a job seeker and provide your education and professional details.",
"የነዋሪነት ምዝገባ፣ ማረጋገጫ ወይም መልቀቂያ ለመጠየቅ ቅጹን ይሙሉ።":"Complete this form to request residence registration, certification or clearance.",
"ያጋጠምዎትን የአገልግሎት ችግር በዝርዝር ያቅርቡ።":"Describe the service issue you experienced in detail.",
"የውሃ መቋረጥ፣ የቧንቧ ፍሳሽ፣ የውሃ ጥራት ወይም የሂሳብ ችግር ለማሳወቅ ይጠቀሙ።":"Report water interruptions, pipe leaks, water-quality concerns or billing issues.",
"አዲስ የውሃ ግንኙነት፣ የቆጣሪ ጥያቄ ወይም የአገልግሎት ለውጥ ማመልከቻ ያስገቡ።":"Apply for a new water connection, water meter or service change.",
"ለከንቲባ ቢሮ የስብሰባ ቀጠሮ፣ የጥያቄ ደብዳቤ ወይም የሕዝብ ጉዳይ ማመልከቻ ያቅርቡ።":"Submit a meeting request, inquiry letter or public-service request to the Mayor's Office.",
"ስለ አገልግሎቱ":"About this service",
"ለማመልከት የሚያስፈልጉ":"What you need to apply",
"ትክክለኛ የግል መረጃ":"Accurate personal information",
"የመታወቂያ ፎቶ/ስካን":"Photo or scan of your ID",
"የአመልካች የቅርብ ጊዜ ፎቶ":"Recent applicant photo",
"ከጉዳዩ ጋር የተያያዙ ተጨማሪ ሰነዶች (ካሉ)":"Additional supporting documents, if any",
"የግል ሰነዶችና ፎቶዎች በዚህ የማመልከቻ ሂደት ወደ አገልጋይ አይላኩም። አሁን የጽሑፍ መረጃዎችና የEKA ቁጥር ብቻ ይመዘገባሉ። ስሱ ሰነዶችን እስከ ደህንነቱ የተጠበቀ የፋይል ማስገቢያ እስኪዘጋጅ ድረስ አያያይዙ።":"Personal documents and photos are not uploaded to the server through this application form. Currently, only text information and the EKA reference number are recorded. Do not attach sensitive documents until a secure file-upload service is available.",
"የአገልግሎት ማመልከቻ ቅጽ":"Service Application Form",
"ሙሉ ስም":"Full Name",
"ስልክ ቁጥር":"Phone Number",
"የመታወቂያ ቁጥር":"Identification Number",
"ኢሜይል (ካለ)":"Email (optional)",
"የጉዳዩ ዝርዝር":"Describe Your Request",
"ጥያቄዎን በዝርዝር ይጻፉ":"Describe your request in detail",
"የመታወቂያ ፎቶ/ስካን":"ID Photo/Scan",
"የአመልካች ፎቶ":"Applicant Photo",
"ተጨማሪ ሰነድ (ካለ)":"Additional Document (optional)",
"ማመልከቻውን አስገባ　➜":"Submit Application　➜",
"የኩነት ዓይነት":"Type of Event",
"የተመዘገበው ሰው ሙሉ ስም (ከነአያት)":"Full Name of Person Being Registered",
"ጾታ":"Sex",
"የኩነቱ ቦታ":"Place of Event",
"የኩነቱ ቀን":"Date of Event",
"ወር":"Month",
"ቀን":"Day",
"ዓ.ም":"E.C. Year",
"የአባት መረጃ":"Father's Information",
"የአባት ሙሉ ስም (ከነአያት)":"Father's Full Name",
"የአባት የትውልድ ወር":"Father's Birth Month",
"የአባት የትውልድ ቀን":"Father's Birth Day",
"የአባት የትውልድ ዓ.ም":"Father's Birth Year (E.C.)",
"የአባት ዜግነት":"Father's Nationality",
"የአባት የትምህርት ሁኔታ":"Father's Education",
"የአባት ሥራ":"Father's Occupation",
"የአባት አድራሻ":"Father's Address",
"የእናት መረጃ":"Mother's Information",
"የእናት ሙሉ ስም (ከነአያት)":"Mother's Full Name",
"የእናት የትውልድ ወር":"Mother's Birth Month",
"የእናት የትውልድ ቀን":"Mother's Birth Day",
"የእናት የትውልድ ዓ.ም":"Mother's Birth Year (E.C.)",
"የእናት ዜግነት":"Mother's Nationality",
"የእናት የትምህርት ሁኔታ":"Mother's Education",
"የእናት ሥራ":"Mother's Occupation",
"የእናት አድራሻ":"Mother's Address",
"የአመልካች እውቂያ መረጃ":"Applicant Contact Information",
"የአመልካች ሙሉ ስም":"Applicant's Full Name",
"የሚያስፈልጉ ሰነዶችና ፎቶ":"Required Documents and Photo",
"የመታወቂያ ሰነድ (JPG, PNG ወይም PDF)":"Identification Document (JPG, PNG or PDF)",
"የአመልካች ፎቶ (JPG ወይም PNG)":"Applicant Photo (JPG or PNG)",
"ከ2MB ያልበለጠ":"Maximum 2 MB",
"ተጨማሪ ማብራሪያ":"Additional Information",
"ተጨማሪ መረጃ ካለ ይጻፉ":"Enter any additional information",
"የክፍያ ደረሰኝ ማስገቢያ ቅጽ":"Payment Receipt Submission Form",
"ስለ ክፍያ ደረሰኝ ማስገቢያ":"About Payment Receipt Submission",
"ክፍያ ከፈጸሙ በኋላ የክፍያ መረጃዎንና ደረሰኙን እዚህ ያስገቡ።":"After making a payment, enter the payment details and upload your receipt here.",
"አስፈላጊ ማስታወሻ":"Important Information",
"የክፍያ መንገድዎን ይምረጡ።":"Select your payment method.",
"የግብይት ማጣቀሻ ቁጥሩን በትክክል ያስገቡ።":"Enter the transaction reference number correctly.",
"የደረሰኝ ፎቶ ወይም PDF ያያይዙ።":"Attach a photo or PDF of the receipt.",
"ይህ ቅጽ ደረሰኝን ለማስገባት ብቻ ነው። ክፍያው አይፈጽምም፤ የተላከው ደረሰኝም በቢሮው እስኪረጋገጥ ድረስ ክፍያ እንደተረጋገጠ አይቆጠርም።":"This form only submits a payment receipt; it does not process payments. A submitted receipt is not proof of payment until verified by the office.",
"የEKA ማመልከቻ ቁጥር":"EKA Application Reference Number",
"የአገልግሎት ዓይነት":"Service Type",
"የከፈሉበት መንገድ":"Payment Method",
"የግብይት ማጣቀሻ ቁጥር":"Transaction Reference Number",
"የአመልካች ስም (አማራጭ)":"Applicant Name (optional)",
"የክፍያ ደረሰኝ (JPG, PNG, WEBP ወይም PDF)":"Payment Receipt (JPG, PNG, WEBP or PDF)",
"ፋይሉ ከ4MB መብለጥ የለበትም።":"File size must not exceed 4 MB.",
"የክፍያ መረጃና ደረሰኝ":"Payment Details and Receipt",
"የወሳኝ ኩነት ምዝገባ ማመልከቻ ቅጽ":"Vital Events Registration Application Form",
"እባክዎ የሚከተሉትን መረጃዎች በጥንቃቄ ይሙሉ።":"Please complete the following information carefully.",
"የኩነቱ አይነትና የተመዘገበው ሰው መረጃ":"Event Type and Registered Person's Information",
"ሌላ ወሳኝ ኩነት":"Other Vital Event",
"ከተማ / ቀበሌ / ቦታ":"City / Kebele / Location",
"የአባት የትውልድ ዓ.ም":"Father's Birth Year (E.C.)",
"የእናት የትውልድ ዓ.ም":"Mother's Birth Year (E.C.)",
"ይህ የመረጃ ማስገቢያ ቅጽ ነው። የሕጋዊ ምዝገባ ውሳኔና የሰርተፊኬት አሰጣጥ በሚመለከተው የመንግሥት ቢሮ ይከናወናል።":"This is an information-submission form. Legal registration decisions and certificate issuance are handled by the relevant government office.",
"እባክዎ የEKA ማመልከቻ ቁጥርዎን ያስገቡ።":"Please enter your EKA application reference number.",
"እባክዎ JPG, PNG, WEBP ወይም PDF ፋይል ይምረጡ።":"Please select a JPG, PNG, WEBP or PDF file.",
"ፋይሉ ከ4MB በላይ ነው። እባክዎ ትንሽ ፋይል ይምረጡ።":"The file is larger than 4 MB. Please choose a smaller file.",
"ደረሰኙ እየተላከ ነው…":"Submitting receipt…",
"ፋይሉን ማንበብ አልተቻለም።":"Unable to read the file.",
"ማስገባቱ አልተሳካም።":"Submission failed.",
"ደረሰኙ ከEKA ቁጥር":"Receipt received for EKA reference",
"ጋር ተቀብለናል። ክፍያው በቢሮው እስኪረጋገጥ ይጠብቁ።":"has been received. Please wait for the office to verify the payment.",
"ማስገባት አልተሳካም፦":"Submission failed:"

"የሚፈልጉት ተቋም":"Institution","የጥያቄው ዓይነት":"Request Type","የኩነት ዓይነት":"Event Type","የኩነቱ ቀን":"Event Date",
"የሚፈልጉት ቢሮ/ተቋም":"Office or Institution","የቀጠሮ ቀን":"Appointment Date","የቀጠሮ ሰዓት":"Appointment Time",
"የክፍያ ዓይነት":"Payment Type","የደረሰኝ ቁጥር":"Receipt Number","የቤት/ይዞታ ኮድ":"House/Property Code",
"ቀበሌ/አካባቢ":"Kebele/Area","የንብረት መለያ ቁጥር":"Property Identification Number",
"የማስተላለፍ ምክንያት":"Reason for Transfer","የሙያ ዘርፍ":"Professional Field","የሥራ ልምድ":"Work Experience",
"የጥያቄ ዓይነት":"Request Type","የመኖሪያ አድራሻ":"Residential Address","የቅሬታ ዘርፍ":"Complaint Category",
"የቅሬታው ቦታ":"Complaint Location","የቅሬታ ዓይነት":"Complaint Type","የደንበኛ ቁጥር (ካለ)":"Customer Number (if available)",
"የችግሩ ቦታ":"Problem Location","የማመልከቻ ዓይነት":"Application Type",
"የንብረት/ደንበኛ ቁጥር (ካለ)":"Property/Customer Number (if available)",
"የአገልግሎት አድራሻ":"Service Address","የጥያቄው ርዕስ":"Request Subject",
"ይምረጡ":"Select","ሌላ":"Other","ልደት":"Birth","ጋብቻ":"Marriage","ሞት":"Death",
"የውሃ መቋረጥ":"Water interruption","የቧንቧ ፍሳሽ":"Pipe leak","የውሃ ጥራት":"Water quality",
"የሂሳብ ችግር":"Billing issue","ሌላ አገልግሎት":"Other service",
"የነዋሪነት ምዝገባ":"Residence registration","የነዋሪነት ማረጋገጫ":"Residence certification",
"የነዋሪነት መልቀቂያ":"Residence clearance","አዲስ አገልግሎት":"New service",
"ማሻሻያ":"Modification","ማረጋገጫ":"Certification"
};
const attrMap{
"ሙሉ ስም":"Full Name","የመታወቂያ ቁጥር":"Identification Number","የክፍያ ማጣቀሻ ቁጥር":"Payment reference number",
"የአመልካች ሙሉ ስም":"Applicant's full name","የአባት ሙሉ ስም":"Father's full name","የእናት ሙሉ ስም":"Mother's full name",
"ወር":"Month","ቀን":"Day","ዓ.ም":"E.C. year","የአመልካች ስም":"Applicant's name",
"የክፍያ ማጣቀሻ ቁጥር":"Payment reference number","ተጨማሪ መረጃ ካለ ይጻፉ":"Enter additional information"
};
const originals=new WeakMap(), attrOriginals=new WeakMap();
function translateNode(node,lang){
 const original=originals.has(node)?originals.get(node):node.nodeValue;
 if(!originals.has(node))originals.set(node,original);
 const key=original.trim();
 if(lang==="en"&&textMap[key])node.nodeValue=original.replace(key,textMap[key]);
 else if(lang==="am")node.nodeValue=original;
}
function translateAttrs(el,lang){
 for(const name of ["placeholder","aria-label","title"]){
  if(!el.hasAttribute(name))continue;
  let saved=attrOriginals.get(el);if(!saved){saved={};attrOriginals.set(el,saved);}
  if(!(name in saved))saved[name]=el.getAttribute(name);
  const original=saved[name],key=original.trim();
  if(lang==="en"&&attrMap[key])el.setAttribute(name,original.replace(key,attrMap[key]));
  else if(lang==="am")el.setAttribute(name,original);
 }
}
function apply(lang){
 const target=root();if(!target)return;
 const walker=document.createTreeWalker(target,NodeFilter.SHOW_TEXT);
 let node;while((node=walker.nextNode()))translateNode(node,lang);
 target.querySelectorAll("input,textarea,select,button,[aria-label],[title]").forEach(el=>translateAttrs(el,lang));
 target.dataset.language=lang;
}
function current(){try{return localStorage.getItem("ekaSiteLanguage")==="en"?"en":"am";}catch(_){return "am";}}
let queued=false;
function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;apply(current());});}
const target=root();
if(target){
 new MutationObserver(schedule).observe(target,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["placeholder","aria-label","title"]});
 apply(current());
}
const selector=document.getElementById("siteLanguage");
if(selector)selector.addEventListener("change",()=>setTimeout(()=>apply(selector.value),0));
window.addEventListener("storage",e=>{if(e.key==="ekaSiteLanguage")apply(current());});
window.addEventListener("eka-language-change",e=>apply(e.detail==="en"?"en":"am"));
})();
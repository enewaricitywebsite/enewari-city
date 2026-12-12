import { createClient } from "https://esm.sh/@neon/neon-js";
const DB="https://ep-square-haze-awkf06s9.c-12.us-east-1.aws.neon.tech/enewari_city";
const API="https://br-orange-darkness-awm2ak5f-ekajobs.compute.c-12.us-east-1.aws.neon.tech/";
const client=createClient(DB,{auth:{allowAnonymous:true}});
const $=id=>document.getElementById(id);
let language="am",activeJob=null,timer=null;
function setLanguage(lang){
 language=lang==="en"?"en":"am";document.documentElement.lang=language;
 document.querySelectorAll("[data-am][data-en]").forEach(el=>{el.textContent=language==="en"?el.dataset.en:el.dataset.am;});
 $("jobsLanguage").value=language;
 try{localStorage.setItem("ekaSiteLanguage",language);}catch(_){}
 if(activeJob)renderJob(activeJob);
}
function dateText(value){return new Date(value).toLocaleString(language==="en"?"en-US":"am-ET",{year:"numeric",month:"long",day:"numeric",hour:"2-digit",minute:"2-digit"});}
function countdown(){
 if(!activeJob)return;const diff=new Date(activeJob.deadline_at).getTime()-Date.now();
 if(diff<=0){clearInterval(timer);$("jobContent").hidden=true;$("jobExpired").hidden=false;$("applicationPanel").hidden=true;return;}
 const d=Math.floor(diff/86400000),h=Math.floor(diff%86400000/3600000),m=Math.floor(diff%3600000/60000),s=Math.floor(diff%60000/1000);
 $("jobCountdown").textContent=[d,h,m,s].map((n,i)=>String(n).padStart(i===0?1:2,"0")).join(":");
}
function renderJob(job){
 activeJob=job;$("jobLoading").hidden=true;$("jobEmpty").hidden=true;$("jobExpired").hidden=true;$("jobContent").hidden=false;
 $("jobTitle").textContent=language==="en"?job.title_en:job.title_am;
 $("jobBody").textContent=language==="en"?job.body_en:job.body_am;
 $("jobDeadline").textContent=dateText(job.deadline_at);
 if(job.image_url){$("jobImage").src=job.image_url;$("jobImage").hidden=false;}else{$("jobImage").hidden=true;}
 countdown();if(timer)clearInterval(timer);timer=setInterval(countdown,1000);
}
async function loadJob(){
 try{
  const result=await client.from("job_postings").select("id,title_am,title_en,body_am,body_en,image_url,deadline_at,is_published").eq("is_published",true).gt("deadline_at",new Date().toISOString()).order("created_at",{ascending:false}).limit(1);
  if(result.error)throw result.error;
  if(!result.data||!result.data.length){$("jobLoading").hidden=true;$("jobEmpty").hidden=false;return;}
  renderJob(result.data[0]);
 }catch(error){$("jobLoading").hidden=true;$("jobEmpty").hidden=false;$("jobEmpty").querySelector("p").textContent=(language==="en"?"Unable to load vacancy details. Please try again later.":"የማስታወቂያውን መረጃ መጫን አልተቻለም። እባክዎ ቆይተው ይሞክሩ።");console.warn("EKA vacancies:",error);}
}
$("jobsLanguage").addEventListener("change",e=>setLanguage(e.target.value));
$("applyNow").addEventListener("click",()=>{$("applicationPanel").hidden=false;$("applicationPanel").scrollIntoView({behavior:"smooth",block:"start"});});
async function anonymousToken(){
 let r=null;
 try{if(client.auth.getAnonymousToken)r=await client.auth.getAnonymousToken();}catch(_){}
 let token=typeof r==="string"?r:(r?.data?.token||r?.token||r?.data?.access_token);
 if(!token){r=await client.auth.token();token=r?.data?.token||r?.token;}
 if(!token)throw new Error(language==="en"?"Could not establish a secure submission session. Refresh and try again.":"የደህንነት ግንኙነት ማቋቋም አልተቻለም። ገጹን አድስና እንደገና ይሞክሩ።");
 return token;
}
$("jobApplicationForm").addEventListener("submit",async e=>{
 e.preventDefault();const form=e.currentTarget;if(!form.reportValidity()||!activeJob)return;
 const status=$("jobFormStatus"),button=form.querySelector('button[type="submit"]');
 const allowed=["application/pdf","image/jpeg","image/png","image/webp"];
 for(const name of ["unemploymentLetter","identityDocument","educationDocument"]){const file=form.elements[name].files[0];if(!file||!allowed.includes(file.type)||file.size>4*1024*1024){status.textContent=language==="en"?"Each required document must be PDF/JPG/PNG/WEBP and under 4 MB.":"እያንዳንዱ ሰነድ PDF/JPG/PNG/WEBP መሆንና ከ4MB በታች መሆን አለበት።";status.className="job-form-status is-error";return;}}
 if(new Date(activeJob.deadline_at).getTime()<=Date.now()){countdown();return;}
 button.disabled=true;status.textContent=language==="en"?"Submitting securely…":"ማመልከቻው በደህንነት እየተላከ ነው…";status.className="job-form-status";
 try{
  const token=await anonymousToken(),fd=new FormData(form);fd.append("jobId",activeJob.id);
  const response=await fetch(API+"apply",{method:"POST",headers:{Authorization:"Bearer "+token},body:fd});
  const data=await response.json().catch(()=>({}));
  if(!response.ok||!data.success)throw new Error(data.error||"Application failed");
  status.textContent=(language==="en"?"Your application was received. Tracking code: ":"ማመልከቻዎ ተቀብሏል። የመከታተያ ቁጥር፦ ")+data.trackingCode;
  status.className="job-form-status is-success";form.reset();
 }catch(error){status.textContent=(language==="en"?"Submission failed: ":"ማመልከቻው አልተሳካም፦ ")+(error.message||"Please try again.");status.className="job-form-status is-error";}
 finally{button.disabled=false;}
});
try{const saved=localStorage.getItem("ekaSiteLanguage");setLanguage(saved==="en"?"en":"am");}catch(_){setLanguage("am");}
setTimeout(()=>{const splash=$("jobsSplash");if(splash){splash.classList.remove("is-active");splash.setAttribute("aria-hidden","true");}},1500);
loadJob();
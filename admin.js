import { createClient } from "https://esm.sh/@neon/neon-js";
const DATABASE_URL="https://ep-square-haze-awkf06s9.c-12.us-east-1.aws.neon.tech/enewari_city";
const client=createClient(DATABASE_URL);
const auth=client.auth;
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let currentUser=null,currentRole=null,currentAdminId=null,adminDirectory=[];
async function api(path,options={}){
 const [table,queryString=""]=path.split("?");
 const params=new URLSearchParams(queryString);
 const method=(options.method||"GET").toUpperCase();
 let q=client.from(table);
 const filters=[];
 for(const [key,value] of params.entries()){
  if(key==="select"||key==="order"||key==="limit")continue;
  if(value.startsWith("eq."))filters.push([key,value.slice(3)]);
 }
 if(method==="GET"){
  q=q.select(params.get("select")||"*");
  const order=params.get("order");
  if(order){const [column,direction]=order.split(".");q=q.order(column,{ascending:direction!=="desc"});}
  const limit=params.get("limit");if(limit)q=q.limit(Number(limit));
 }else if(method==="POST"){
  q=q.insert(JSON.parse(options.body||"{}")).select("*");
 }else if(method==="PATCH"){
  q=q.update(JSON.parse(options.body||"{}")).select("*");
 }else if(method==="DELETE"){
  q=q.delete();
 }
 for(const [key,value] of filters)q=q.eq(key,value);
 const result=await q;
 if(result.error)throw new Error(result.error.message||"ዳታቤዝ ጥያቄው አልተሳካም።");
 return result.data||[];
}
function status(id,msg,ok=false){const el=$(id);el.textContent=msg;el.style.color=ok?"#087a4b":"#b42318";}
async function activate(session){const user=session?.user||session?.session?.user||session;if(!user?.id)throw new Error("የተጠቃሚ መለያ ማረጋገጥ አልተቻለም።");currentUser=user;const rows=await api("admin_users?select=id,email,display_name,role,is_active&auth_user_id=eq."+encodeURIComponent(user.id)+"&is_active=eq.true&limit=1");if(!rows?.length){$("authStatus").textContent="መለያዎ ተፈጥሯል፣ ግን የአድሚን ፈቃድ ገና አልተሰጠውም። የፈቃድ ማረጋገጫ ከተደረገ በኋላ ይግቡ።";$("authStatus").style.color="#b45309";return;}currentRole=rows[0].role;currentAdminId=rows[0].id;$("authCard").hidden=true;$("dashboard").hidden=false;$("adminUserName").textContent=rows[0].display_name||user.name||user.email;$("adminUserRole").textContent="የሥራ ድርሻ፦ "+currentRole;await Promise.all([loadPosts(),loadNotices(),loadSubmissions(),loadMetrics()]);if(typeof applyAdminLanguage==="function")applyAdminLanguage(adminLanguage);}
async function login(){const f=$("authForm");status("authStatus","በመግባት ላይ…",true);try{const r=await auth.signIn.email({email:f.elements.email.value.trim(),password:f.elements.password.value});if(r.error)throw new Error(r.error.message||"መግባት አልተሳካም።");const s=await auth.getSession();await activate(s.data);}catch(e){status("authStatus",e.message||"መግባት አልተሳካም።");}}
$("authForm").addEventListener("submit",e=>{e.preventDefault();login();});
function showAuthForm(which){$("authForm").hidden=which!=="login";$("forgotPasswordForm").hidden=which!=="forgot";$("resetPasswordForm").hidden=which!=="reset";$("authStatus").textContent="";}
$("forgotPasswordButton").addEventListener("click",()=>{const f=$("forgotPasswordForm");f.elements.email.value=$("authForm").elements.email.value.trim();showAuthForm("forgot");});
$("backToLogin").addEventListener("click",()=>showAuthForm("login"));
$("forgotPasswordForm").addEventListener("submit",async e=>{e.preventDefault();const email=e.currentTarget.elements.email.value.trim();status("authStatus","የመመለሻ አገናኝ በመላክ ላይ…",true);try{const result=await auth.requestPasswordReset({email,redirectTo:location.origin+location.pathname+"?reset=1"});if(result?.error)throw new Error(result.error.message||"የመመለሻ አገናኙን መላክ አልተሳካም።");status("authStatus","የመመለሻ አገናኝ ከተቻለ ወደ ኢሜይልዎ ተልኳል። Inbox እና Spam ይመልከቱ።",true);}catch(err){status("authStatus",err.message||"ኢሜይሉን መላክ አልተቻለም።");}});
$("resetPasswordForm").addEventListener("submit",async e=>{e.preventDefault();const f=e.currentTarget,p=f.elements.password.value;if(p!==f.elements.confirmPassword.value){status("authStatus","የይለፍ ቃሎቹ አይዛመዱም።");return;}const token=new URLSearchParams(location.search).get("token");if(!token){status("authStatus","የመመለሻ አገናኙ ትክክለኛ አይደለም። አዲስ አገናኝ ይጠይቁ።");return;}status("authStatus","የይለፍ ቃሉን በመቀየር ላይ…",true);try{const result=await auth.resetPassword({newPassword:p,token});if(result?.error)throw new Error(result.error.message||"የይለፍ ቃሉን መቀየር አልተሳካም።");history.replaceState({},"",location.pathname);showAuthForm("login");status("authStatus","የይለፍ ቃልዎ ተቀይሯል። አሁን በአዲሱ የይለፍ ቃል ይግቡ።",true);}catch(err){status("authStatus",err.message||"የይለፍ ቃል መቀየር አልተሳካም።");}});
if(new URLSearchParams(location.search).get("reset")==="1")showAuthForm("reset");

$("signupButton").addEventListener("click",async()=>{const f=$("authForm");if(!f.reportValidity())return;if(!f.elements.name.value.trim()){status("authStatus","እባክዎ ሙሉ ስምዎን ያስገቡ።");f.elements.name.focus();return;}status("authStatus","መለያ በመፍጠር ላይ…",true);try{const r=await auth.signUp.email({email:f.elements.email.value.trim(),password:f.elements.password.value,name:f.elements.name.value.trim()||f.elements.email.value.trim()});if(r.error)throw new Error(r.error.message||"መለያ መፍጠር አልተሳካም።");status("authStatus","መለያው ተፈጥሯል። አሁን የአድሚን ፈቃድ ማረጋገጫ ያስፈልጋል።",true);}catch(e){status("authStatus",e.message||"መለያ መፍጠር አልተሳካም።");}});
$("logoutButton").addEventListener("click",async()=>{await auth.signOut();location.reload();});
document.querySelectorAll("[data-tab]").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll("[data-tab]").forEach(x=>x.classList.toggle("active",x===btn));["posts","notices","submissions"].forEach(k=>$("tab-"+k).hidden=k!==btn.dataset.tab);}));
async function loadPosts(){const box=$("postsList");box.innerHTML='<p class="admin-empty">በመጫን ላይ…</p>';try{const rows=await api("news_posts?select=id,title,body,category,status,created_at&order=created_at.desc&limit=40");box.innerHTML="";if(!rows.length){box.innerHTML='<p class="admin-empty">ገና ልጥፍ የለም።</p>';return;}rows.forEach(x=>{const el=document.createElement("article");el.className="admin-record";el.innerHTML='<h3>'+esc(x.title)+'</h3><small>'+esc(x.category)+' · '+esc(x.status)+' · #'+x.id+'</small><p>'+esc(x.body)+'</p><div class="admin-record-actions"><button data-post-action="publish" data-id="'+x.id+'">አትም</button><button data-post-action="draft" data-id="'+x.id+'">ረቂቅ አድርግ</button><button data-post-action="delete" data-id="'+x.id+'">ሰርዝ</button></div>';box.appendChild(el);});}catch(e){box.textContent=e.message;}}
async function savePost(publish){const f=$("postForm");if(!f.reportValidity())return;const file=f.elements.image.files[0];const button=$("postPublishButton");if(file&&(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>5*1024*1024)){status("postStatus","ፎቶው JPG/PNG/WEBP እና ከ5MB በታች መሆን አለበት።");return;}button.disabled=true;try{let imageUrl="";if(file){status("postStatus","ፎቶውን ወደ ማከማቻ በመላክ ላይ…",true);const fd=new FormData();fd.append("image",file,file.name);const uploaded=await jobFunction("job-image",{method:"POST",body:fd});imageUrl=uploaded.imageUrl||uploaded.url||uploaded.publicUrl||"";if(!imageUrl)throw new Error("ፎቶው ተልኳል ግን የፎቶ አድራሻ አልተመለሰም።");}status("postStatus","ልጥፉን በዳታቤዝ በማስቀመጥ ላይ…",true);const payload={title:f.elements.title.value.trim(),body:f.elements.body.value.trim(),category:f.elements.category.value,image_keys:imageUrl?[imageUrl]:[],status:publish?"published":"draft",author_email:currentUser.email||null,published_at:publish?new Date().toISOString():null};await api("news_posts",{method:"POST",body:JSON.stringify(payload)});f.reset();status("postStatus",publish?"ልጥፉ በተሳካ ሁኔታ ታትሟል።":"ልጥፉ እንደ ረቂቅ ተቀምጧል።",true);await loadPosts();}catch(e){console.error("EKA savePost failed",e);status("postStatus",e.message||"ልጥፉን ማስቀመጥ አልተሳካም።");}finally{button.disabled=false;}}
$("postForm").addEventListener("submit",e=>{e.preventDefault();savePost(true);});$("postPublishButton").addEventListener("click",()=>savePost(true));$("saveDraftButton").addEventListener("click",()=>savePost(false));
$("postsList").addEventListener("click",async e=>{const b=e.target.closest("[data-post-action]");if(!b)return;const id=b.dataset.id,action=b.dataset.postAction;try{if(action==="delete"){if(!confirm("ይህን ልጥፍ ለመሰረዝ እርግጠኛ ነዎት?"))return;await api("news_posts?id=eq."+id,{method:"DELETE"});}else{const publish=action==="publish";await api("news_posts?id=eq."+id,{method:"PATCH",body:JSON.stringify({status:publish?"published":"draft",published_at:publish?new Date().toISOString():null,updated_at:new Date().toISOString()})});}await loadPosts();}catch(err){alert(err.message);}});

async function loadMetrics(){
 const ids=["metricVisits","metricOnline","metricLikes","metricComments"];
 ids.forEach(id=>{if($(id))$(id).textContent="…";});
 try{
  const rows=await api("admin_site_metrics?select=total_visits,online_now,total_likes,total_comments&limit=1");
  const m=rows[0]||{};
  $("metricVisits").textContent=Number(m.total_visits||0).toLocaleString();
  $("metricOnline").textContent=Number(m.online_now||0).toLocaleString();
  $("metricLikes").textContent=Number(m.total_likes||0).toLocaleString();
  $("metricComments").textContent=Number(m.total_comments||0).toLocaleString();
  $("metricsUpdated").textContent="የመጨረሻ ማደሻ፦ "+new Date().toLocaleTimeString("am-ET");
 }catch(e){$("metricsUpdated").textContent="መረጃ መጫን አልተቻለም፦ "+(e.message||"");ids.forEach(id=>{if($(id))$(id).textContent="—";});}
}
$("refreshMetrics")?.addEventListener("click",loadMetrics);

async function loadNotices(){const box=$("noticesList");box.innerHTML='<p class="admin-empty">በመጫን ላይ…</p>';try{const rows=await api("notifications?select=id,title,body,category,is_published,created_at&order=created_at.desc&limit=40");box.innerHTML="";if(!rows.length){box.innerHTML='<p class="admin-empty">ማሳወቂያ የለም።</p>';return;}rows.forEach(x=>{const el=document.createElement("article");el.className="admin-record";el.innerHTML='<h3>'+esc(x.title)+'</h3><small>'+esc(x.category)+' · '+(x.is_published?"ታትሟል":"ረቂቅ")+'</small><p>'+esc(x.body)+'</p>';box.appendChild(el);});}catch(e){box.textContent=e.message;}}
$("noticeForm").addEventListener("submit",async e=>{e.preventDefault();const f=e.currentTarget;if(!f.reportValidity())return;status("noticeStatus","በማስቀመጥ ላይ…",true);try{await api("notifications",{method:"POST",body:JSON.stringify({title:f.elements.title.value.trim(),body:f.elements.body.value.trim(),category:f.elements.category.value,target_url:f.elements.target_url.value.trim()||null,audience:"all",is_published:true,published_at:new Date().toISOString()})});f.reset();status("noticeStatus","ማሳወቂያው ታትሟል።",true);await loadNotices();}catch(err){status("noticeStatus",err.message);}});
async function loadSubmissions(){const box=$("submissionsList");box.innerHTML='<p class="admin-empty">በመጫን ላይ…</p>';try{const rows=await api("user_submissions?select=id,tracking_code,service_key,full_name,phone,email,subject,message,attachment_keys,status,admin_reply,created_at&order=created_at.desc&limit=100");box.innerHTML="";if(!rows.length){box.innerHTML='<p class="admin-empty">ጥያቄዎች ገና አልተቀበሉም።</p>';return;}rows.forEach(x=>{const el=document.createElement("article");el.className="admin-record";const attachments=Array.isArray(x.attachment_keys)&&x.attachment_keys.length?'<p><b>የተያያዙ ፋይሎች፦</b> '+x.attachment_keys.map(esc).join('፣ ')+'</p>':'';el.innerHTML='<h3>'+esc(x.full_name)+' · '+esc(x.service_key)+'</h3><small>'+esc(x.tracking_code)+' · '+esc(x.phone||x.email||"") +' · '+esc(x.status)+'</small><p>'+esc(x.subject||"")+'<br>'+esc(x.message).replace(/\\n/g,"<br>")+'</p>'+attachments+'<textarea data-reply="'+x.id+'" placeholder="የአስተዳደር ምላሽ">'+esc(x.admin_reply||"")+'</textarea><div class="admin-record-actions"><select data-status="'+x.id+'"><option value="received">ተቀብሏል</option><option value="reviewing">በግምገማ ላይ</option><option value="in_progress">በሂደት ላይ</option><option value="answered">ተመልሷል</option><option value="closed">ተዘግቷል</option></select><button data-save-sub="'+x.id+'">ለውጡን አስቀምጥ</button></div>';el.dataset.oldStatus=x.status;el.dataset.oldReply=x.admin_reply||"";box.appendChild(el);el.querySelector("select").value=x.status;});}catch(e){box.textContent=e.message;}}
$("submissionsList").addEventListener("click",async e=>{
 const b=e.target.closest("[data-save-sub]");if(!b)return;
 const id=b.dataset.saveSub,el=b.closest(".admin-record"),reply=el.querySelector("[data-reply]").value,statusValue=el.querySelector("[data-status]").value,oldStatus=el.dataset.oldStatus||statusValue,oldReply=el.dataset.oldReply||"";
 try{
  await api("user_submissions?id=eq."+id,{method:"PATCH",body:JSON.stringify({admin_reply:reply,status:statusValue,updated_at:new Date().toISOString()})});
  if(oldStatus!==statusValue||oldReply!==reply){
   const eventType=oldStatus!==statusValue?"status_changed":"response_updated";
   const note=oldReply!==reply?(adminLanguage==="en"?"Official response updated":"የአስተዳደር ምላሽ ተዘምኗል"):null;
   try{await api("submission_events",{method:"POST",body:JSON.stringify({submission_id:Number(id),actor_admin_user_id:currentAdminId,event_type:eventType,old_status:oldStatus,new_status:statusValue,note})});}
   catch(logError){console.warn("Submission event log failed:",logError);}
  }
  el.dataset.oldStatus=statusValue;el.dataset.oldReply=reply;b.textContent="ተቀምጧል ✓";
 }catch(err){alert(err.message);}
});
(async()=>{try{const r=await auth.getSession();const session=r.data?.session||r.data;if(session?.user)await activate(r.data);}catch(e){console.warn("EKA admin session:",e);}})();


// EKA Admin extensions: bilingual UI and homepage card management
let adminLanguage="am";
const adminTranslations={
"የእነዋሪ ከተማ አስተዳደር":"Enewari City Administration","ከንቲባ ቢሮ · ENEWARI CITY ADMINISTRATION":"Mayor's Office · ENEWARI CITY ADMINISTRATION","← ወደ ዋናው ገጽ":"← Back to Homepage","የአስተዳዳሪ ፓነል":"Admin Dashboard","ዜና፣ ማሳወቂያዎችና የተጠቃሚ ጥያቄዎችን በአንድ ቦታ ያስተዳድሩ።":"Manage news, notifications and citizen requests in one place.","ወደ አድሚን ይግቡ":"Admin Sign In","የአስተዳዳሪ መለያዎን ይጠቀሙ። አዲስ መለያ መፍጠር ብቻውን የአድሚን ፈቃድ አይሰጥም።":"Use your administrator account. Creating an account does not automatically grant admin access.","ሙሉ ስም":"Full name","ስም":"Name","ኢሜይል":"Email","የይለፍ ቃል":"Password","ግባ":"Sign in","አዲስ መለያ ፍጠር":"Create account","የይለፍ ቃል ረሳሁ?":"Forgot password?","የመለያዎ ኢሜይል":"Account email","የመመለሻ አገናኝ ላክ":"Send reset link","ወደ መግቢያ ተመለስ":"Back to sign in","አዲስ የይለፍ ቃል":"New password","የይለፍ ቃሉን ድገም":"Confirm password","የይለፍ ቃል ቀይር":"Reset password","አስተዳዳሪ":"Administrator","ውጣ":"Sign out","ዜናና ማስታወቂያ":"News & Posts","ማሳወቂያ":"Notifications","የተጠቃሚ ጥያቄዎች":"Citizen Requests","የዋና ገጽ ካርዶች":"Homepage Cards","አዲስ ልጥፍ ፍጠር":"Create a Post","የሚታተመው ጽሑፍና የተለጠፈው ፎቶ ብቻ ይታያሉ።":"Only published text and uploaded photos will be displayed.","የልጥፉ ርዕስ":"Post title","የልጥፉ ይዘት":"Post content","የልጥፍ ዓይነት":"Post category","ማስታወቂያ":"Announcement","ዜና":"News","የሥራ ዕድል":"Job opportunity","የውሃ መረጃ":"Water information","ዝግጅት":"Event","የፎቶ አድራሻ (አማራጭ)":"Photo URL (optional)","ልጥፉን አትም":"Publish post","እንደ ረቂቅ አስቀምጥ":"Save draft","የተመዘገቡ ልጥፎች":"Saved posts","ማሳወቂያ ፍጠር":"Create notification","ርዕስ":"Title","መልዕክት":"Message","የአገልግሎት ክፍል":"Service category","አጠቃላይ":"General","አገልግሎቶች":"Services","ሥራ":"Jobs","ውሃ":"Water","የሚከፍተው አገናኝ":"Target link","ማሳወቂያ አትም":"Publish notification","የተጠቃሚ ጥያቄዎችና ቅሬታዎች":"Citizen Requests & Complaints","የተቀበሉ ጥያቄዎችን ይመልከቱና ሁኔታቸውን ያዘምኑ።":"Review incoming requests and update their status.","ጥያቄዎችን በሁኔታ ማጣራት":"Filter requests by status","ሁሉም":"All","አዲስ የገቡ":"New","በግምገማ ላይ":"Under review","በሂደት ላይ":"In progress","የተመለሱ":"Answered","የተዘጉ":"Closed","የዋና ገጽ ካርዶች አስተዳደር":"Homepage Card Management","እያንዳንዱን የአገልግሎት ካርድ በአማርኛና በEnglish ያስተካክሉ፤ ያብሩ/ያጥፉ እና ቅደም ተከተሉን ይቀይሩ።":"Edit each service card in Amharic and English, show or hide it, and change its order.","የካርድ ርዕስ (አማርኛ)":"Card title (Amharic)","ንዑስ ርዕስ (አማርኛ)":"Subtitle (Amharic)","መግለጫ (አማርኛ)":"Description (Amharic)","የካርድ ምልክት / Icon":"Card icon","የቅደም ተከተል ቁጥር":"Display order","በዋናው ገጽ ላይ ይታይ":"Show on homepage","ለውጡን አስቀምጥ":"Save changes","አጽዳ":"Clear","ሁሉም የአገልግሎት ካርዶች":"All service cards","ልጥፉ በማስቀመጥ ላይ…":"Saving post…","በመጫን ላይ…":"Loading…","ገና ልጥፍ የለም።":"No posts yet.","ማሳወቂያ የለም።":"No notifications yet.","ጥያቄዎች ገና አልተቀበሉም።":"No requests received yet.","የአስተዳደር ምላሽ":"Admin response","አዲስ ልጥፍ / አጽዳ":"New post / Clear","ፎቶ አስወግድ":"Remove photo","ርዕስ ወይም ጽሑፍ ፈልግ":"Search title or content","ሁሉም ልጥፎች":"All posts","የታተሙ":"Published","ከፍለጋው ጋር የሚዛመድ ልጥፍ አልተገኘም።":"No posts match your search." 
};
function applyAdminLanguage(lang){
 adminLanguage=lang==="en"?"en":"am";
 document.documentElement.lang=adminLanguage;
 try{localStorage.setItem("ekaAdminLanguage",adminLanguage)}catch(_){}
 const root=document.querySelector(".admin-body");
 if(!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(node=>{
  if(!node.__ekaOriginalText)node.__ekaOriginalText=node.nodeValue;
  const original=node.__ekaOriginalText,trimmed=original.trim();
  if(!trimmed)return;
  const translated=adminTranslations[trimmed];
  if(adminLanguage==="en"&&translated)node.nodeValue=original.replace(trimmed,translated);
  else if(adminLanguage==="am")node.nodeValue=original;
 });
 document.querySelectorAll("#cardForm label").forEach(label=>{const input=label.querySelector("input,textarea");if(input)input.placeholder=adminLanguage==="en"?"Enter "+(input.name||"value").replaceAll("_"," "):"";});
}
const languageSelect=$("languageSelect");
if(languageSelect){
 languageSelect.value=localStorage.getItem("ekaAdminLanguage")||"am";
 languageSelect.addEventListener("change",()=>applyAdminLanguage(languageSelect.value));
 setTimeout(()=>{const splash=$("adminSplash");if(splash)splash.classList.add("is-hidden");},1650);
 applyAdminLanguage(languageSelect.value);
}
async function loadCards(){
 const box=$("cardsList");if(!box)return;
 box.innerHTML='<p class="admin-empty">በመጫን ላይ…</p>';
 try{
  const rows=await api("site_cards?select=service_key,icon,title_am,title_en,subtitle_am,subtitle_en,description_am,description_en,is_active,sort_order&order=sort_order.asc");
  box.innerHTML="";
  if(!rows.length){box.innerHTML='<p class="admin-empty">ካርዶች አልተገኙም።</p>';return;}
  rows.forEach(x=>{
   const el=document.createElement("article");el.className="admin-record";
   el.innerHTML='<h3>'+esc(x.title_am)+' <small>/ '+esc(x.title_en)+'</small></h3><small>'+esc(x.service_key)+' · '+(x.is_active?"በዋናው ገጽ ላይ ንቁ":"ተደብቋል")+' · #'+esc(x.sort_order)+'</small><p>'+esc(x.description_am)+'</p><div class="admin-record-actions"><button type="button" data-edit-card="'+esc(x.service_key)+'">አስተካክል / Edit</button><button type="button" data-toggle-card="'+esc(x.service_key)+'" data-active="'+String(x.is_active)+'">'+(x.is_active?"ደብቅ / Hide":"አሳይ / Show")+'</button></div>';
   box.appendChild(el);
  });
  box.__rows=rows;
 }catch(e){box.textContent=e.message||"የካርድ መረጃ መጫን አልተቻለም።";}
}
function fillCardForm(x){
 const f=$("cardForm");if(!f||!x)return;
 ["service_key","title_am","title_en","subtitle_am","subtitle_en","description_am","description_en","icon","sort_order"].forEach(k=>f.elements[k].value=x[k]??"");
 f.elements.is_active.checked=!!x.is_active;
 $("cardStatus").textContent="";f.scrollIntoView({behavior:"smooth",block:"start"});
}
$("cardsList")?.addEventListener("click",async e=>{
 const edit=e.target.closest("[data-edit-card]"),toggle=e.target.closest("[data-toggle-card]");
 if(edit){const x=$("cardsList").__rows?.find(r=>r.service_key===edit.dataset.editCard);fillCardForm(x);return;}
 if(toggle){const active=toggle.dataset.active!=="true";try{await api("site_cards?service_key=eq."+encodeURIComponent(toggle.dataset.toggleCard),{method:"PATCH",body:JSON.stringify({is_active:active,updated_at:new Date().toISOString()})});await loadCards();}catch(err){alert(err.message);}}
});
$("cardForm")?.addEventListener("submit",async e=>{
 e.preventDefault();const f=e.currentTarget;if(!f.reportValidity())return;
 const key=f.elements.service_key.value;if(!key){status("cardStatus","እባክዎ ከዝርዝሩ ካርድ ይምረጡ።");return;}
 const payload={title_am:f.elements.title_am.value.trim(),title_en:f.elements.title_en.value.trim(),subtitle_am:f.elements.subtitle_am.value.trim(),subtitle_en:f.elements.subtitle_en.value.trim(),description_am:f.elements.description_am.value.trim(),description_en:f.elements.description_en.value.trim(),icon:f.elements.icon.value.trim()||"▦",sort_order:Number(f.elements.sort_order.value),is_active:f.elements.is_active.checked,updated_at:new Date().toISOString()};
 try{await api("site_cards?service_key=eq."+encodeURIComponent(key),{method:"PATCH",body:JSON.stringify(payload)});status("cardStatus","የካርዱ ለውጥ ተቀምጧል።",true);await loadCards();}catch(err){status("cardStatus",err.message);}
});
$("cardFormReset")?.addEventListener("click",()=>{$("cardForm").reset();$("cardForm").elements.service_key.value="";$("cardStatus").textContent="";});
$("submissionFilter")?.addEventListener("change",()=>loadSubmissions());
const originalLoadSubmissions=loadSubmissions;
loadSubmissions=async function(){
 const filter=$("submissionFilter")?.value||"all",box=$("submissionsList");
 box.innerHTML='<p class="admin-empty">በመጫን ላይ…</p>';
 try{
  const suffix=filter==="all"?"":"&status=eq."+encodeURIComponent(filter);
    const rows=await api("user_submissions?select=id,tracking_code,service_key,full_name,phone,email,subject,message,attachment_keys,status,admin_reply,department_key,created_at&order=created_at.desc&limit=100"+suffix);
  await loadAdminDirectory();
  const [assignmentRows,staffRows]=await Promise.all([
   api("submission_assignments?select=submission_id,assigned_admin_user_id,department_key"),
   api("service_staff_assignments?select=admin_user_id,service_key,department_key,is_active&is_active=eq.true&limit=1000")
  ]);
  const assignmentMap=new Map(assignmentRows.map(a=>[String(a.submission_id),a]));
  const view=$("assignmentView")?.value||"all";
  const visibleRows=rows.filter(x=>{const assigned=assignmentMap.get(String(x.id))?.assigned_admin_user_id;return view==="mine"?String(assigned||"")===String(currentAdminId||"")&&!!currentAdminId:view==="unassigned"?!assigned:true;});
  box.innerHTML="";
  if(!visibleRows.length){box.innerHTML='<p class="admin-empty">በዚህ ሁኔታ ጥያቄ የለም።</p>';return;}
  visibleRows.forEach(x=>{const el=document.createElement("article");el.className="admin-record";const attachments=Array.isArray(x.attachment_keys)&&x.attachment_keys.length?'<p><b>'+(adminLanguage==="en"?"Attachments:":"የተያያዙ ፋይሎች፦")+'</b> '+x.attachment_keys.map(esc).join('፣ ')+'</p>':'';
  const assigned=assignmentMap.get(String(x.id));
  const departmentAliases={"water-complaint":"water","water-application":"water"};
  const departmentKey=x.department_key||departmentAliases[x.service_key]||x.service_key;
  const eligibleIds=new Set(staffRows.filter(st=>st.service_key===x.service_key||st.department_key===departmentKey).map(st=>String(st.admin_user_id)));
  if(assigned?.assigned_admin_user_id)eligibleIds.add(String(assigned.assigned_admin_user_id));
  const staffOptions='<option value="">'+(adminLanguage==="en"?"Unassigned":"ገና አልተመደበም")+'</option>'+adminDirectory.filter(a=>a.is_active&&eligibleIds.has(String(a.id))).map(a=>'<option value="'+a.id+'" '+(String(assigned?.assigned_admin_user_id||"")===String(a.id)?"selected":"")+'">'+esc(a.display_name||a.email)+' · '+esc(a.role)+'</option>').join("");
  el.dataset.oldStatus=x.status;el.dataset.oldReply=x.admin_reply||"";el.innerHTML='<h3>'+esc(x.full_name)+' · '+esc(x.service_key)+'</h3><small>'+esc(x.tracking_code)+' · '+esc(x.phone||x.email||"")+' · '+esc(x.status)+' · '+(x.created_at?new Date(x.created_at).toLocaleString(adminLanguage==="en"?"en-US":"am-ET"):"")+'</small><p>'+esc(x.subject||"")+'<br>'+esc(x.message)+'</p>'+attachments+'<textarea data-reply="'+x.id+'" placeholder="'+(adminLanguage==="en"?"Write an official response":"የአስተዳደር ምላሽ")+'">'+esc(x.admin_reply||"")+'</textarea><div class="admin-record-actions"><select data-status="'+x.id+'"><option value="received">ተቀብሏል / Received</option><option value="reviewing">በግምገማ ላይ / Reviewing</option><option value="in_progress">በሂደት ላይ / In progress</option><option value="answered">ተመልሷል / Answered</option><option value="closed">ተዘግቷል / Closed</option></select><button data-save-sub="'+x.id+'">'+(adminLanguage==="en"?"Save response":"ምላሹን አስቀምጥ")+'</button></div><div class="admin-record-actions"><select data-assignee="'+x.id+'">'+staffOptions+'</select><button type="button" data-assign-sub="'+x.id+'">'+(adminLanguage==="en"?"Assign staff":"ሠራተኛ መድብ")+'</button><button type="button" data-sub-history="'+x.id+'">'+(adminLanguage==="en"?"History":"ታሪክ")+'</button></div><div class="submission-history" data-history-box="'+x.id+'" hidden></div>';box.appendChild(el);el.querySelector("[data-status]").value=x.status;});
 }catch(e){box.textContent=e.message;}
};
document.querySelectorAll("[data-tab]").forEach(btn=>btn.addEventListener("click",()=>{
 const key=btn.dataset.tab;
 document.querySelectorAll("[data-tab]").forEach(x=>x.classList.toggle("active",x===btn));
 ["posts","notices","submissions","cards","jobs","ai","assignments"].forEach(k=>{const panel=$("tab-"+k);if(panel)panel.hidden=k!==key;});
 if(key==="cards")loadCards();if(key==="notices")loadMetrics();if(key==="assignments")loadAssignments();if(key==="ai"){loadAIMessages();applyAdminLanguage(adminLanguage);}
}));


// Post editing, notification lifecycle controls and language refresh
let postPreviewObjectUrls=[];
function showPostImagePreview(url,label){
 const box=$("postImagePreview");if(!box)return;
 box.replaceChildren();
 postPreviewObjectUrls.forEach(u=>URL.revokeObjectURL(u));postPreviewObjectUrls=[];
 const urls=Array.isArray(url)?url:(url?[url]:[]);
 if(!urls.length){box.hidden=true;return;}
 urls.forEach((item,index)=>{
  const img=document.createElement("img");img.src=item;img.alt=(label||"የልጥፍ ፎቶ")+" "+(index+1);img.loading="lazy";
  if(String(item).startsWith("blob:"))postPreviewObjectUrls.push(item);
  box.append(img);
 });
 const caption=document.createElement("span");caption.textContent=label||("የተመረጡ ፎቶዎች: "+urls.length);
 box.append(caption);box.hidden=false;
}
function applyPostFilters(){
 const box=$("postsList");if(!box)return;
 const q=($("postSearch")?.value||"").trim().toLocaleLowerCase();
 const filter=$("postStatusFilter")?.value||"all";
 let shown=0;
 [...box.children].forEach(el=>{
  const row=el.__postRow||{};
  const matchesStatus=filter==="all"||row.status===filter;
  const matchesText=!q||[row.title,row.body,row.category].some(v=>String(v||"").toLocaleLowerCase().includes(q));
  el.hidden=!(matchesStatus&&matchesText);if(!el.hidden)shown++;
 });
 let empty=box.querySelector(".admin-filter-empty");
 if(!shown&&box.__rows?.length){if(!empty){empty=document.createElement("p");empty.className="admin-empty admin-filter-empty";empty.textContent="ከፍለጋው ጋር የሚዛመድ ልጥፍ አልተገኘም።";box.appendChild(empty);}empty.hidden=false;}
 else if(empty)empty.hidden=true;
}
loadPosts=async function(){
 const box=$("postsList");box.innerHTML='<p class="admin-empty">በመጫን ላይ…</p>';
 try{
  const rows=await api("news_posts?select=id,title,body,category,status,image_keys,published_at,created_at&order=created_at.desc&limit=100");
  box.innerHTML="";box.__rows=rows;
  if(!rows.length){box.innerHTML='<p class="admin-empty">ገና ልጥፍ የለም።</p>';return;}
  rows.forEach(x=>{
   const el=document.createElement("article");el.className="admin-record";el.__postRow=x;
   const images=Array.isArray(x.image_keys)?x.image_keys:[];
   const validImages=images.filter(v=>typeof v==="string"&&/^https?:\/\//i.test(v));
   el.innerHTML=(validImages.length?'<div class="admin-post-thumbs">'+validImages.map((src,i)=>'<img class="admin-post-thumb" src="'+esc(src)+'" alt="'+esc(x.title)+' '+(i+1)+'" loading="lazy">').join('')+'</div>':"")+
    '<h3>'+esc(x.title)+'</h3><div class="admin-post-meta"><small>'+esc(x.category)+' · '+(x.status==="published"?"ታትሟል":"ረቂቅ")+' · #'+esc(x.id)+'</small></div>'+
    '<p class="admin-post-excerpt">'+esc(x.body)+'</p>'+
    '<div class="admin-record-actions"><button type="button" data-edit-post="'+esc(x.id)+'">አስተካክል / Edit</button><button type="button" data-post-action="publish" data-id="'+esc(x.id)+'">አትም / Publish</button><button type="button" data-post-action="draft" data-id="'+esc(x.id)+'">ረቂቅ / Draft</button><button type="button" data-post-action="delete" data-id="'+esc(x.id)+'">ሰርዝ / Delete</button></div>';
   box.appendChild(el);
  });
  applyPostFilters();
 }catch(e){box.textContent=e.message;}
};
$("postSearch")?.addEventListener("input",applyPostFilters);
$("postStatusFilter")?.addEventListener("change",applyPostFilters);
$("postForm")?.elements.image?.addEventListener("change",e=>{
 const files=Array.from(e.target.files||[]);
 if(files.length>5){status("postStatus","እስከ 5 ፎቶ ብቻ ይምረጡ።");e.target.value="";showPostImagePreview("","");return;}
 const invalid=files.find(file=>!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>5*1024*1024);
 if(invalid){status("postStatus","እያንዳንዱ ፎቶ JPG/PNG/WEBP እና ከ5MB በታች መሆን አለበት።");e.target.value="";showPostImagePreview("","");return;}
 showPostImagePreview(files.map(file=>URL.createObjectURL(file)),files.length+" ፎቶ ተመርጠዋል");
});
function resetPostForm(){
 const f=$("postForm");if(!f)return;f.reset();f.elements.postId.value="";f.elements.imageUrl.value="";
 showPostImagePreview("","");$("postStatus").textContent="";
}
$("postFormReset")?.addEventListener("click",resetPostForm);
$("clearPostImage")?.addEventListener("click",()=>{
 const f=$("postForm");f.elements.image.value="";f.elements.imageUrl.value="";showPostImagePreview("","");
});
$("postsList")?.addEventListener("click",e=>{
 const b=e.target.closest("[data-edit-post]");if(!b)return;
 const x=$("postsList").__rows?.find(r=>String(r.id)===b.dataset.editPost);if(!x)return;
 const f=$("postForm");f.elements.postId.value=x.id;f.elements.title.value=x.title;f.elements.body.value=x.body;f.elements.category.value=x.category;
 f.elements.image.value="";const images=Array.isArray(x.image_keys)?x.image_keys:[];
 f.elements.imageUrl.value=JSON.stringify(images);showPostImagePreview(images,x.title);
 f.scrollIntoView({behavior:"smooth",block:"start"});
 status("postStatus",adminLanguage==="en"?"Editing selected post":"የተመረጠውን ልጥፍ እያስተካከሉ ነው።",true);
});
savePost=async function(publish){
 const f=$("postForm");if(!f.reportValidity())return;
 const id=f.elements.postId.value,button=$("postPublishButton"),draft=$("saveDraftButton"),files=Array.from(f.elements.image.files||[]);
 if(files.length>5||files.some(file=>!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>5*1024*1024)){status("postStatus","እስከ 5 ፎቶ ይምረጡ፤ እያንዳንዱ JPG/PNG/WEBP እና ከ5MB በታች ይሁን።");return;}
 if(button)button.disabled=true;if(draft)draft.disabled=true;
 try{
  let images=[];
  try{const previous=JSON.parse(f.elements.imageUrl.value||"[]");if(Array.isArray(previous))images=previous.filter(v=>typeof v==="string"&&/^https?:\/\//i.test(v));else if(typeof previous==="string"&&/^https?:\/\//i.test(previous))images=[previous];}catch{const previous=f.elements.imageUrl.value.trim();if(/^https?:\/\//i.test(previous))images=[previous];}
  for(let index=0;index<files.length;index++){
   const file=files[index];
   status("postStatus",adminLanguage==="en"?("Uploading photo "+(index+1)+" of "+files.length+"…"):("ፎቶ "+(index+1)+" / "+files.length+" በመላክ ላይ…"),true);
   const fd=new FormData();fd.append("image",file,file.name);
   const uploaded=await jobFunction("job-image",{method:"POST",body:fd});
   const image=uploaded.imageUrl||uploaded.url||uploaded.publicUrl||"";
   if(!image||!/^https?:\/\//i.test(image))throw new Error(uploaded.error||("ፎቶ "+(index+1)+" ማስቀመጥ አልተሳካም።"));
   images.push(image);
  }
  const now=new Date().toISOString();
  const payload={title:f.elements.title.value.trim(),body:f.elements.body.value.trim(),category:f.elements.category.value,image_keys:images,status:publish?"published":"draft",author_email:currentUser?.email||null,published_at:publish?now:null,updated_at:now};
  status("postStatus",adminLanguage==="en"?"Saving post…":"ልጥፉን በዳታቤዝ በማስቀመጥ ላይ…",true);
  const saved=await api(id?"news_posts?id=eq."+encodeURIComponent(id):"news_posts",{method:id?"PATCH":"POST",body:JSON.stringify(payload)});
  if(!saved.length)throw new Error("ዳታቤዙ ልጥፉን አልመለሰም። የአድሚን ፈቃድዎን ያረጋግጡ።");
  resetPostForm();
  status("postStatus",adminLanguage==="en"?(publish?"Post published successfully":"Draft saved successfully"):(publish?"ልጥፉ በተሳካ ሁኔታ ታትሟል።":"ልጥፉ እንደ ረቂቅ ተቀምጧል።"),true);
  await loadPosts();
 }catch(e){console.error("EKA post save failed",e);status("postStatus",e.message||"ልጥፉን ማስቀመጥ አልተሳካም።");}
 finally{if(button)button.disabled=false;if(draft)draft.disabled=false;}
};
loadNotices=async function(){
 const box=$("noticesList");box.innerHTML='<p class="admin-empty">በመጫን ላይ…</p>';
 try{const rows=await api("notifications?select=id,title,body,category,target_url,is_published,created_at&order=created_at.desc&limit=100");box.innerHTML="";
 if(!rows.length){box.innerHTML='<p class="admin-empty">ማሳወቂያ የለም።</p>';return;}
 rows.forEach(x=>{const el=document.createElement("article");el.className="admin-record";el.innerHTML='<h3>'+esc(x.title)+'</h3><small>'+esc(x.category)+' · '+(x.is_published?"ታትሟል / Published":"ረቂቅ / Draft")+'</small><p>'+esc(x.body)+'</p><div class="admin-record-actions"><button type="button" data-edit-notice="'+x.id+'">አስተካክል / Edit</button><button type="button" data-toggle-notice="'+x.id+'" data-published="'+String(x.is_published)+'">'+(x.is_published?"ደብቅ / Unpublish":"አትም / Publish")+'</button><button type="button" data-delete-notice="'+x.id+'">ሰርዝ / Delete</button></div>';box.appendChild(el);});
 box.__rows=rows;
 }catch(e){box.textContent=e.message;}
};
$("noticesList")?.addEventListener("click",async e=>{
 const edit=e.target.closest("[data-edit-notice]"),toggle=e.target.closest("[data-toggle-notice]"),del=e.target.closest("[data-delete-notice]");
 if(edit){const x=$("noticesList").__rows?.find(r=>String(r.id)===edit.dataset.editNotice);if(!x)return;const f=$("noticeForm");f.elements.noticeId.value=x.id;f.elements.title.value=x.title;f.elements.body.value=x.body;f.elements.category.value=x.category;f.elements.target_url.value=x.target_url||"";f.scrollIntoView({behavior:"smooth",block:"start"});return;}
 if(toggle){const publish=toggle.dataset.published!=="true";try{await api("notifications?id=eq."+encodeURIComponent(toggle.dataset.toggleNotice),{method:"PATCH",body:JSON.stringify({is_published:publish,published_at:publish?new Date().toISOString():null})});await loadNotices();}catch(err){alert(err.message);}return;}
 if(del){if(!confirm("ይህን ማሳወቂያ ለመሰረዝ እርግጠኛ ነዎት?"))return;try{await api("notifications?id=eq."+encodeURIComponent(del.dataset.deleteNotice),{method:"DELETE"});await loadNotices();}catch(err){alert(err.message);}}
});
const oldNoticeForm=$("noticeForm");
if(oldNoticeForm){const fresh=oldNoticeForm.cloneNode(true);oldNoticeForm.replaceWith(fresh);fresh.addEventListener("submit",async e=>{
 e.preventDefault();if(!fresh.reportValidity())return;
 const id=fresh.elements.noticeId.value;
 const payload={title:fresh.elements.title.value.trim(),body:fresh.elements.body.value.trim(),category:fresh.elements.category.value,target_url:fresh.elements.target_url.value.trim()||null,audience:"all",is_published:true,published_at:new Date().toISOString()};
 status("noticeStatus",adminLanguage==="en"?"Saving notification…":"ማሳወቂያው በማስቀመጥ ላይ…",true);
 try{await api(id?"notifications?id=eq."+encodeURIComponent(id):"notifications",{method:id?"PATCH":"POST",body:JSON.stringify(payload)});fresh.reset();fresh.elements.noticeId.value="";status("noticeStatus",adminLanguage==="en"?"Notification saved":"ማሳወቂያው ተቀምጧል።",true);await loadNotices();}
 catch(err){status("noticeStatus",err.message);}
});}


const EKA_JOB_API="https://br-orange-darkness-awm2ak5f-ekajobs.compute.c-12.us-east-1.aws.neon.tech/";
async function getJobAdminToken(){
 const s=await auth.getSession();
 const session=s?.data?.session||s?.session||s?.data||{};
 const t=session.token||session.access_token||s?.data?.token||s?.token;
 if(!t)throw new Error("የአድሚን የደህንነት ቶከን አልተገኘም። እባክዎ ውጣ ብለው እንደገና ይግቡ።");
 return t;
}
async function jobFunction(path,options){
 const token=await getJobAdminToken(),response=await fetch(EKA_JOB_API+path,{...options,headers:{...(options?.headers||{}),Authorization:"Bearer "+token}});
 const data=await response.json().catch(()=>({}));
 if(!response.ok||data.error)throw new Error(data.error||"የአገልጋይ ጥያቄው አልተሳካም።");
 return data;
}
async function loadJobPosts(){
 const box=$("jobPostsList");if(!box)return;box.innerHTML='<p class="admin-empty">በመጫን ላይ…</p>';
 try{
  const rows=await api("job_postings?select=id,title_am,title_en,deadline_at,is_published,image_url,created_at&order=created_at.desc&limit=100");
  box.innerHTML="";if(!rows.length){box.innerHTML='<p class="admin-empty">የቅጥር ማስታወቂያ ገና አልተለጠፈም።</p>';return;}
  rows.forEach(x=>{const el=document.createElement("article");el.className="admin-record";
   const expired=new Date(x.deadline_at).getTime()<=Date.now();
   el.innerHTML='<h3>'+esc(x.title_am)+' <small>/ '+esc(x.title_en)+'</small></h3><small>'+esc(new Date(x.deadline_at).toLocaleString("am-ET"))+' · '+(expired?"ጊዜው አልቋል":x.is_published?"ታትሟል":"ረቂቅ")+'</small>'+(x.image_url?'<p><a href="'+esc(x.image_url)+'" target="_blank" rel="noopener">የማስታወቂያ ፎቶ ይመልከቱ</a></p>':"")+'<div class="admin-record-actions"><button type="button" data-edit-job="'+esc(x.id)+'">አስተካክል / Edit</button><button type="button" data-toggle-job="'+esc(x.id)+'" data-published="'+String(x.is_published)+'">'+(x.is_published?"ደብቅ / Unpublish":"አትም / Publish")+'</button><button type="button" data-delete-job="'+esc(x.id)+'">ሰርዝ / Delete</button></div>';
   box.appendChild(el);
  });box.__rows=rows;
 }catch(e){box.textContent=e.message;}
}
async function loadJobApplications(){
 const box=$("jobApplicationsList");if(!box)return;box.innerHTML='<p class="admin-empty">በመጫን ላይ…</p>';
 try{
  const filter=$("jobApplicationFilter")?.value||"all",suffix=filter==="all"?"":"&status=eq."+encodeURIComponent(filter);
  const rows=await api("job_applications?select=id,tracking_code,job_id,full_name,sex,age,education_level,birth_place,zone,woreda,kebele,phone,email,unemployment_letter_key,identity_document_key,education_document_key,status,admin_notes,created_at&order=created_at.desc&limit=200"+suffix);
  box.innerHTML="";if(!rows.length){box.innerHTML='<p class="admin-empty">ገና የቅጥር ማመልከቻ አልተቀበለም።</p>';return;}
  rows.forEach(x=>{const el=document.createElement("article");el.className="admin-record job-applicant-record";
   el.innerHTML='<h3>'+esc(x.full_name)+'</h3><small>'+esc(x.tracking_code)+' · '+esc(new Date(x.created_at).toLocaleString("am-ET"))+'</small><div class="job-applicant-details"><span>ጾታ፦ '+esc(x.sex)+'</span><span>ዕድሜ፦ '+esc(x.age)+'</span><span>ትምህርት፦ '+esc(x.education_level)+'</span><span>ትውልድ፦ '+esc(x.birth_place)+'</span><span>ዞን፦ '+esc(x.zone)+'</span><span>ወረዳ፦ '+esc(x.woreda)+'</span><span>ቀበሌ፦ '+esc(x.kebele)+'</span><span>ስልክ፦ '+esc(x.phone)+'</span><span>ኢሜይል፦ '+esc(x.email||"—")+'</span></div><div class="job-doc-actions"><button type="button" data-job-doc="'+esc(x.unemployment_letter_key)+'">የሥራ አጥ ደብዳቤ አውርድ</button><button type="button" data-job-doc="'+esc(x.identity_document_key)+'">መታወቂያ አውርድ</button><button type="button" data-job-doc="'+esc(x.education_document_key)+'">የትምህርት ማስረጃ አውርድ</button></div><label>የአመልካች ሁኔታ<select data-job-status="'+esc(x.id)+'"><option value="received">አዲስ</option><option value="reviewing">በግምገማ ላይ</option><option value="shortlisted">ወደ ቀጣይ ዙር የተመረጠ</option><option value="rejected">አልተመረጠም</option><option value="accepted">ተቀጥሯል</option></select></label><label>የአድሚን ማስታወሻ<textarea data-job-notes="'+esc(x.id)+'" rows="2">'+esc(x.admin_notes||"")+'</textarea></label><div class="admin-record-actions"><button type="button" data-save-job-app="'+esc(x.id)+'">ሁኔታውን አስቀምጥ</button></div>';
   box.appendChild(el);el.querySelector("[data-job-status]").value=x.status;
  });
 }catch(e){box.textContent=e.message;}
}
$("jobPostForm")?.addEventListener("submit",async e=>{
 e.preventDefault();const f=e.currentTarget;if(!f.reportValidity())return;
 const titleAm=f.elements.title_am.value.trim(),titleEn=f.elements.title_en.value.trim(),bodyAm=f.elements.body_am.value.trim(),bodyEn=f.elements.body_en.value.trim();if(titleAm.length<2||titleEn.length<2){status("jobPostStatus","የሥራ ርዕሱን በሁለቱም ቋንቋዎች ቢያንስ 2 ቁምፊ ያስገቡ።");return;}if(bodyAm.length<10||bodyEn.length<10){status("jobPostStatus","የሥራ ዝርዝር መረጃው በአማርኛና English ቢያንስ 10 ቁምፊ መሆን አለበት።");return;}const deadline=new Date(f.elements.deadline_at.value);if(!Number.isFinite(deadline.getTime())||deadline.getTime()<=Date.now()){status("jobPostStatus","የመጨረሻ ቀኑ ወደፊት ያለ ቀን መሆን አለበት።");return;}
 const button=f.querySelector('button[type="submit"]');button.disabled=true;status("jobPostStatus","ማስታወቂያው በማስቀመጥ ላይ…",true);
 try{
  let imageUrl=f.elements.imageUrl.value.trim();const file=f.elements.image.files[0];
  if(file){if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>5*1024*1024)throw new Error("ፎቶው JPG/PNG/WEBP እና ከ5MB በታች መሆን አለበት።");const fd=new FormData();fd.append("image",file);const uploaded=await jobFunction("job-image",{method:"POST",body:fd});imageUrl=uploaded.imageUrl;}
  const id=f.elements.jobPostId.value,publish=f.elements.is_published.checked;
  const payload={title_am:f.elements.title_am.value.trim(),title_en:f.elements.title_en.value.trim(),body_am:f.elements.body_am.value.trim(),body_en:f.elements.body_en.value.trim(),image_url:imageUrl||null,deadline_at:deadline.toISOString(),is_published:publish,published_at:publish?new Date().toISOString():null,updated_at:new Date().toISOString()};
  await api(id?"job_postings?id=eq."+encodeURIComponent(id):"job_postings",{method:id?"PATCH":"POST",body:JSON.stringify(payload)});
  f.reset();f.elements.jobPostId.value="";f.elements.imageUrl.value="";status("jobPostStatus","የቅጥር ማስታወቂያው ተቀምጧል።",true);await loadJobPosts();
 }catch(err){status("jobPostStatus",err.message||"ማስቀመጥ አልተሳካም።");}
 finally{button.disabled=false;}
});
$("jobPostReset")?.addEventListener("click",()=>{$("jobPostForm").reset();$("jobPostForm").elements.jobPostId.value="";$("jobPostForm").elements.imageUrl.value="";$("jobPostStatus").textContent="";});
$("jobPostsList")?.addEventListener("click",async e=>{
 const edit=e.target.closest("[data-edit-job]"),toggle=e.target.closest("[data-toggle-job]"),del=e.target.closest("[data-delete-job]");
 if(edit){const x=$("jobPostsList").__rows?.find(r=>String(r.id)===edit.dataset.editJob);if(!x)return;const f=$("jobPostForm");f.elements.jobPostId.value=x.id;f.elements.title_am.value=x.title_am;f.elements.title_en.value=x.title_en;f.elements.body_am.value=x.body_am;f.elements.body_en.value=x.body_en;f.elements.imageUrl.value=x.image_url||"";const d=new Date(x.deadline_at);f.elements.deadline_at.value=new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16);f.elements.is_published.checked=!!x.is_published;f.scrollIntoView({behavior:"smooth",block:"start"});return;}
 if(toggle){try{await api("job_postings?id=eq."+encodeURIComponent(toggle.dataset.toggleJob),{method:"PATCH",body:JSON.stringify({is_published:toggle.dataset.published!=="true",published_at:toggle.dataset.published!=="true"?new Date().toISOString():null,updated_at:new Date().toISOString()})});await loadJobPosts();}catch(err){alert(err.message);}return;}
 if(del){if(!confirm("ይህን የቅጥር ማስታወቂያ ለመሰረዝ እርግጠኛ ነዎት? ማመልከቻ ካለበት መሰረዝ አይቻልም።"))return;try{await api("job_postings?id=eq."+encodeURIComponent(del.dataset.deleteJob),{method:"DELETE"});await loadJobPosts();}catch(err){alert(err.message);}}
});
$("jobApplicationFilter")?.addEventListener("change",loadJobApplications);
$("jobApplicationsList")?.addEventListener("click",async e=>{
 const doc=e.target.closest("[data-job-doc]"),save=e.target.closest("[data-save-job-app]");
 if(doc){const tab=window.open("about:blank","_blank");if(tab)tab.opener=null;try{const result=await jobFunction("document-download",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:doc.dataset.jobDoc})});if(tab)tab.location.href=result.url;else location.href=result.url;}catch(err){if(tab)tab.close();alert(err.message);}return;}
 if(save){const id=save.dataset.saveJobApp,el=save.closest(".admin-record"),statusValue=el.querySelector("[data-job-status]").value,notes=el.querySelector("[data-job-notes]").value;try{await api("job_applications?id=eq."+encodeURIComponent(id),{method:"PATCH",body:JSON.stringify({status:statusValue,admin_notes:notes,updated_at:new Date().toISOString()})});save.textContent="ተቀምጧል ✓";}catch(err){alert(err.message);}}
});
document.querySelectorAll("[data-tab]").forEach(btn=>btn.addEventListener("click",()=>{
 const key=btn.dataset.tab,panel=$("tab-jobs");if(panel)panel.hidden=key!=="jobs";
 if(key==="jobs"){loadJobPosts();loadJobApplications();}
}));
Object.assign(adminTranslations,{
 "የቅጥር ማስታወቂያ":"Recruitment Notices",
 "የቅጥር ማስታወቂያ አስተዳደር":"Recruitment Management",
 "የሥራ መረጃ፣ ፎቶና የመጨረሻ ቀን ያስገቡ። ቀኑ ሲያልፍ ማስታወቂያው በዋናው ገጽ ላይ በራሱ ይደበቃል።":"Enter vacancy details, a photo and the deadline. The notice automatically disappears from the homepage after the deadline.",
 "የማስታወቂያ ርዕስ (አማርኛ)":"Vacancy title (Amharic)",
 "ሙሉ የሥራ መረጃ (አማርኛ)":"Full vacancy details (Amharic)",
 "የማስታወቂያ ፎቶ (JPG/PNG/WEBP፣ ከ5MB በታች)":"Notice photo (JPG/PNG/WEBP, under 5 MB)",
 "የማመልከቻ መጨረሻ ቀንና ሰዓት":"Application deadline",
 "በዋናው ገጽ ላይ አትም":"Publish on homepage",
 "ማስታወቂያውን አስቀምጥ / አትም":"Save / Publish vacancy",
 "የተለጠፉና ረቂቅ ማስታወቂያዎች":"Published and draft vacancies",
 "የተመዘገቡ አመልካቾች":"Registered Applicants",
 "የግል መረጃና የተያያዙ ሰነዶች ለአድሚን ብቻ ይታያሉ።":"Personal details and attached documents are visible only to admins.",
 "የማመልከቻ ሁኔታ":"Application Status"
});
if(typeof applyAdminLanguage==="function")applyAdminLanguage(adminLanguage);

const EKA_AI_URL="https://br-orange-darkness-awm2ak5f-ekaapi.compute.c-12.us-east-1.aws.neon.tech/";
let ekaAIHistory=[],ekaAISending=false;
function ekaAIStorageKey(){return "ekaAdminAIHistory:"+String(currentUser?.id||"guest");}
function saveEKAHistory(){
 try{localStorage.setItem(ekaAIStorageKey(),JSON.stringify(ekaAIHistory.slice(-100)));}
 catch(e){console.warn("EKA local chat backup unavailable",e);}
}
function appendAIMessage(role,content){
 const box=$("aiMessages");if(!box)return;
 const item=document.createElement("article");item.className="eka-ai-message eka-ai-"+role;
 const who=document.createElement("b");who.textContent=role==="user"?"እርስዎ":"EKA AI";
 const body=document.createElement("p");body.textContent=content;item.append(who,body);box.appendChild(item);box.scrollTop=box.scrollHeight;
}
async function loadAIMessages(){
 const box=$("aiMessages");if(!box||!currentUser?.id)return;
 box.innerHTML='<p class="admin-empty">የAI ውይይት በመጫን ላይ…</p>';
 let loadedFromDatabase=false;
 try{
  const rows=await api("eka_ai_messages?select=id,role,content,created_at&user_id=eq."+encodeURIComponent(currentUser.id)+"&order=created_at.asc&limit=100");
  ekaAIHistory=rows.map(x=>({role:x.role,content:x.content}));loadedFromDatabase=true;
  if(ekaAIHistory.length)saveEKAHistory();
 }catch(e){console.warn("EKA AI database history unavailable; using local backup",e);}
 if(!loadedFromDatabase){
  try{const saved=JSON.parse(localStorage.getItem(ekaAIStorageKey())||"[]");if(Array.isArray(saved))ekaAIHistory=saved.filter(x=>x&&["user","assistant"].includes(x.role)&&typeof x.content==="string");}
  catch(_){ekaAIHistory=[];}
 }
 box.innerHTML="";
 if(!ekaAIHistory.length)appendAIMessage("assistant","ሰላም! እኔ የEKA ድረ-ገጽ AI አጋዥ ነኝ። ስለ ድረ-ገጹ አሰራር፣ ኮድ፣ ዳታቤዝ፣ ዜና፣ ቅጥር ወይም የሚታየው ችግር ጠይቁኝ።");
 else ekaAIHistory.forEach(x=>appendAIMessage(x.role,x.content));
 $("aiStatus").textContent=loadedFromDatabase?"ውይይቱ ከዳታቤዝ ተጭኗል።":"የውይይት ታሪክ በዚህ መሣሪያ ላይ ይቀመጣል።";
}
$("aiChatForm")?.addEventListener("submit",async e=>{
 e.preventDefault();if(ekaAISending||!currentUser?.id)return;
 const form=e.currentTarget,input=form.elements.message,content=input.value.trim();if(!content)return;
 ekaAISending=true;const send=$("aiSendButton");if(send)send.disabled=true;input.value="";
 ekaAIHistory.push({role:"user",content});saveEKAHistory();appendAIMessage("user",content);
 try{
  try{await api("eka_ai_messages",{method:"POST",body:JSON.stringify({user_id:String(currentUser.id),role:"user",content})});}
  catch(dbError){console.warn("EKA AI user message DB save deferred",dbError);}
  const history=ekaAIHistory.slice(-12).map(x=>({role:x.role==="assistant"?"model":"user",text:x.content}));
  const response=await fetch(EKA_AI_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({message:content,history})});
  if(!response.ok)throw new Error("HTTP "+response.status);
  const result=await response.json().catch(()=>({}));
  const reply=String(result.reply||"").trim();if(!reply)throw new Error(result.error||"AI ምላሽ አልተገኘም።");
  ekaAIHistory.push({role:"assistant",content:reply});saveEKAHistory();appendAIMessage("assistant",reply);
  try{await api("eka_ai_messages",{method:"POST",body:JSON.stringify({user_id:String(currentUser.id),role:"assistant",content:reply})});}
  catch(dbError){console.warn("EKA AI reply DB save deferred",dbError);$("aiStatus").textContent="ምላሹ ተመልሷል፤ በዚህ መሣሪያ ላይ ተቀምጧል።";}
  if(!$("aiStatus").textContent.includes("መሣሪያ"))$("aiStatus").textContent="ምላሹ ተቀምጧል።";
 }catch(err){appendAIMessage("assistant","ይቅርታ፦ "+(err.message||"ጥያቄውን ማስኬድ አልተቻለም።"));$("aiStatus").textContent="AI ምላሽ ማግኘት አልተቻለም።";console.error("EKA admin AI error:",err);}
 finally{ekaAISending=false;if(send)send.disabled=false;input.focus();}
});
$("aiClearButton")?.addEventListener("click",async()=>{
 if(!currentUser?.id||!confirm("የAI ውይይት ታሪክዎን ሙሉ በሙሉ ማጥፋት ይፈልጋሉ?"))return;
 try{await api("eka_ai_messages?user_id=eq."+encodeURIComponent(currentUser.id),{method:"DELETE"});ekaAIHistory=[];await loadAIMessages();}
 catch(e){alert(e.message||"ታሪኩን ማጥፋት አልተቻለም።");}
});
Object.assign(adminTranslations,{"የEKA AI አጋዥ":"EKA AI Assistant","የEKA ድረ-ገጽ ስርዓትን ለማስተካከል የሚረዳ የአስተዳዳሪ አጋዥ።":"Your AI assistant for maintaining the EKA website system.","የAI ውይይት ታሪክ አጽዳ":"Clear AI chat history","ውይይቱ በዳታቤዝ ይቀመጣል። AI ምክር ይሰጣል፤ ኮድ በቀጥታ አይቀይርም።":"Chat history is saved in the database. AI provides guidance; it does not directly change code.","ጥያቄዎን እዚህ ይጻፉ…":"Type your question here…","ላክ":"Send"});


// EKA staff-to-service assignment management
async function loadAdminDirectory(){
 const rows=await api("admin_users?select=id,email,display_name,role,is_active&is_active=eq.true&order=display_name.asc&limit=300");
 adminDirectory=rows||[];return adminDirectory;
}
async function loadAssignments(){
 const box=$("staffAssignmentsList");if(!box)return;box.innerHTML='<p class="admin-empty">በመጫን ላይ…</p>';
 try{
  const results=await Promise.all([
   api("service_departments?select=department_key,name_am,name_en,is_active&is_active=eq.true&order=name_am.asc"),
   api("site_cards?select=service_key,title_am,title_en,is_active&order=sort_order.asc"),
   api("service_staff_assignments?select=id,admin_user_id,service_key,department_key,is_active&order=id.desc&limit=500"),
   loadAdminDirectory()
  ]);
  const departments=results[0],cards=results[1],staff=results[2],admins=results[3];
  $("assignmentDepartment").innerHTML=departments.map(d=>'<option value="'+esc(d.department_key)+'">'+esc(adminLanguage==="en"?d.name_en:d.name_am)+'</option>').join("");
  $("assignmentService").innerHTML=cards.map(c=>'<option value="'+esc(c.service_key)+'">'+esc(adminLanguage==="en"?c.title_en:c.title_am)+' · '+esc(c.service_key)+'</option>').join("");
  $("assignmentAdmin").innerHTML=admins.map(a=>'<option value="'+a.id+'">'+esc(a.display_name||a.email)+' · '+esc(a.role)+'</option>').join("");
  if(!admins.length){box.innerHTML='<p class="admin-empty">ንቁ አድሚን አልተገኘም።</p>';return;}
  if(!staff.length){box.innerHTML='<p class="admin-empty">ገና የሠራተኛ ምደባ አልተመዘገበም።</p>';return;}
  const adminMap=new Map(admins.map(a=>[String(a.id),a])),cardMap=new Map(cards.map(c=>[c.service_key,c])),depMap=new Map(departments.map(d=>[d.department_key,d]));
  box.innerHTML="";
  staff.forEach(row=>{
   const a=adminMap.get(String(row.admin_user_id)),c=cardMap.get(row.service_key),d=depMap.get(row.department_key);
   const el=document.createElement("article");el.className="admin-record";
   el.innerHTML='<h3>'+esc(a?.display_name||a?.email||("Admin #"+row.admin_user_id))+'</h3><p>'+esc(c?(adminLanguage==="en"?c.title_en:c.title_am):row.service_key)+' · '+esc(d?(adminLanguage==="en"?d.name_en:d.name_am):row.department_key||"")+'</p><small>'+esc(a?.email||"")+' · '+(row.is_active?(adminLanguage==="en"?"Active":"ንቁ"):(adminLanguage==="en"?"Inactive":"የተቋረጠ"))+'</small><div class="admin-record-actions"><button type="button" data-toggle-staff="'+row.id+'" data-active="'+row.is_active+'">'+(row.is_active?(adminLanguage==="en"?"Deactivate":"ምደባውን አቁም"):(adminLanguage==="en"?"Reactivate":"እንደገና አብራ"))+'</button></div>';
   box.appendChild(el);
  });
 }catch(e){box.textContent=e.message||"ምደባዎችን መጫን አልተቻለም።";}
}
$("staffAssignmentForm")?.addEventListener("submit",async e=>{
 e.preventDefault();const f=e.currentTarget;if(!f.reportValidity())return;
 const department_key=f.elements.department_key.value,service_key=f.elements.service_key.value,admin_user_id=Number(f.elements.admin_user_id.value);
 status("assignmentStatus","ምደባውን በማስቀመጥ ላይ…",true);
 try{
  const existing=await api("service_staff_assignments?select=id&admin_user_id=eq."+admin_user_id+"&service_key=eq."+encodeURIComponent(service_key)+"&limit=1");
  if(existing.length)await api("service_staff_assignments?id=eq."+existing[0].id,{method:"PATCH",body:JSON.stringify({department_key,is_active:true})});
  else await api("service_staff_assignments",{method:"POST",body:JSON.stringify({admin_user_id,service_key,department_key,is_active:true})});
  status("assignmentStatus","የሠራተኛ ምደባው ተቀምጧል።",true);await loadAssignments();
 }catch(err){status("assignmentStatus",err.message||"ምደባውን ማስቀመጥ አልተሳካም።");}
});
$("refreshAssignments")?.addEventListener("click",loadAssignments);
$("staffAssignmentsList")?.addEventListener("click",async e=>{
 const b=e.target.closest("[data-toggle-staff]");if(!b)return;const active=b.dataset.active!=="true";
 try{await api("service_staff_assignments?id=eq."+b.dataset.toggleStaff,{method:"PATCH",body:JSON.stringify({is_active:active})});await loadAssignments();}
 catch(err){alert(err.message||"ምደባውን ማዘመን አልተሳካም።");}
});
$("assignmentDepartment")?.addEventListener("change",()=>{});



// Assign incoming citizen submissions to an active staff member
$("submissionsList")?.addEventListener("click",async e=>{
 const b=e.target.closest("[data-assign-sub]");if(!b)return;
 const id=Number(b.dataset.assignSub),el=b.closest(".admin-record"),selected=el.querySelector("[data-assignee]").value;
 try{
  const source=await api("user_submissions?select=id,service_key,department_key&id=eq."+id+"&limit=1");
  if(!source.length)throw new Error("ጥያቄው አልተገኘም።");
  const keyMap={"water-complaint":"water","water-application":"water"};
  const departmentCandidate=source[0].department_key||keyMap[source[0].service_key]||source[0].service_key;
  const departmentRows=await api("service_departments?select=department_key&department_key=eq."+encodeURIComponent(departmentCandidate)+"&limit=1");
  const department_key=departmentRows.length?departmentCandidate:null;
  const existing=await api("submission_assignments?select=submission_id&submission_id=eq."+id+"&limit=1");
  const payload={assigned_admin_user_id:selected?Number(selected):null,assigned_by_admin_user_id:currentAdminId,department_key,updated_at:new Date().toISOString()};
  if(existing.length)await api("submission_assignments?submission_id=eq."+id,{method:"PATCH",body:JSON.stringify(payload)});
  else await api("submission_assignments",{method:"POST",body:JSON.stringify({submission_id:id,...payload})});
  try{await api("submission_events",{method:"POST",body:JSON.stringify({submission_id:id,actor_admin_user_id:currentAdminId,event_type:selected?"staff_assigned":"staff_unassigned",old_status:null,new_status:null,note:selected?("Assigned to admin #"+selected):"Assignment cleared"})});}catch(logError){console.warn("Assignment history log failed:",logError);}
  b.textContent=adminLanguage==="en"?"Assigned ✓":"ተመድቧል ✓";
 }catch(err){alert(err.message||"የጥያቄ ምደባ አልተሳካም።");}
});


// Citizen submission event history

$("submissionsList")?.addEventListener("click",async e=>{
 const b=e.target.closest("[data-sub-history]");if(!b)return;
 const id=Number(b.dataset.subHistory),box=b.closest(".admin-record").querySelector("[data-history-box]");
 if(!box)return;
 if(!box.hidden){box.hidden=true;return;}
 box.hidden=false;box.textContent=adminLanguage==="en"?"Loading history…":"ታሪኩን በመጫን ላይ…";
 try{
  const rows=await api("submission_events?select=id,event_type,old_status,new_status,note,created_at&submission_id=eq."+id+"&order=created_at.desc&limit=50");
  if(!rows.length){box.textContent=adminLanguage==="en"?"No history yet.":"ገና የተመዘገበ ታሪክ የለም።";return;}
  box.innerHTML="";
  rows.forEach(row=>{
   const item=document.createElement("p");
   const when=row.created_at?new Date(row.created_at).toLocaleString(adminLanguage==="en"?"en-US":"am-ET"):"";
   const detail=row.event_type==="status_changed"?(row.old_status+" → "+row.new_status):row.event_type==="response_updated"?(adminLanguage==="en"?"Official response updated":"የአስተዳደር ምላሽ ተዘምኗል"):row.event_type==="staff_assigned"?(adminLanguage==="en"?"Staff assigned":"ሠራተኛ ተመድቧል"):row.event_type==="staff_unassigned"?(adminLanguage==="en"?"Staff assignment cleared":"የሠራተኛ ምደባ ተሰርዟል"):row.event_type;
   item.textContent=when+" · "+detail+(row.note?" · "+row.note:"");
   box.appendChild(item);
  });
 }catch(err){box.textContent=err.message||"ታሪኩን መጫን አልተሳካም።";}
});

// EKA dual-mode assignment: manual override remains available; this action
// automatically assigns only open, currently unassigned submissions.
async function autoAssignOpenSubmissions(){
 const button=$("autoAssignSubmissions");
 if(!button)return;
 if(!["super_admin","admin"].includes(currentRole)){
  status("autoAssignHelp","ይህን ተግባር ለመጠቀም Admin ወይም Super Admin ፈቃድ ያስፈልጋል።");
  return;
 }
 button.disabled=true;
 const original=button.textContent;
 button.textContent=adminLanguage==="en"?"Assigning…":"በመመደብ ላይ…";
 const help=$("autoAssignHelp");
 try{
  const [submissions,assignmentRows,staffRows,admins]=await Promise.all([
   api("user_submissions?select=id,service_key,department_key,status&order=created_at.asc&limit=1000"),
   api("submission_assignments?select=submission_id,assigned_admin_user_id,department_key&limit=2000"),
   api("service_staff_assignments?select=admin_user_id,service_key,department_key,is_active&is_active=eq.true&limit=2000"),
   loadAdminDirectory()
  ]);
  const activeAdmins=new Set(admins.filter(a=>a.is_active).map(a=>String(a.id)));
  const adminNames=new Map(admins.map(a=>[String(a.id),a.display_name||a.email||("Admin #"+a.id)]));
  const openStatuses=new Set(["received","reviewing","in_progress"]);
  const openIds=new Set(submissions.filter(s=>openStatuses.has(s.status)).map(s=>String(s.id)));
  const assignmentMap=new Map(assignmentRows.map(a=>[String(a.submission_id),a]));
  const workload=new Map();
  assignmentRows.forEach(a=>{
   if(a.assigned_admin_user_id&&openIds.has(String(a.submission_id))){
    const id=String(a.assigned_admin_user_id);
    workload.set(id,(workload.get(id)||0)+1);
   }
  });
  const aliases={"water-complaint":"water","water-application":"water"};
  const departments=await api("service_departments?select=department_key");
  const departmentKeys=new Set(departments.map(d=>d.department_key));
  const pending=submissions.filter(s=>openStatuses.has(s.status)&&!assignmentMap.get(String(s.id))?.assigned_admin_user_id);
  let assigned=0,skipped=0,failed=0;
  for(const submission of pending){
   const departmentCandidate=submission.department_key||aliases[submission.service_key]||submission.service_key;
   const departmentKey=departmentKeys.has(departmentCandidate)?departmentCandidate:null;
   const eligible=new Map();
   staffRows.filter(st=>st.is_active&&(st.service_key===submission.service_key||st.department_key===departmentKey)&&activeAdmins.has(String(st.admin_user_id)))
    .forEach(st=>eligible.set(String(st.admin_user_id),st));
   const candidates=[...eligible.keys()].sort((a,b)=>(workload.get(a)||0)-(workload.get(b)||0)||Number(a)-Number(b));
   if(!candidates.length){skipped++;continue;}
   const chosen=candidates[0];
   const payload={assigned_admin_user_id:Number(chosen),assigned_by_admin_user_id:currentAdminId,department_key:departmentKey,updated_at:new Date().toISOString()};
   try{
    const existing=assignmentMap.get(String(submission.id));
    if(existing)await api("submission_assignments?submission_id=eq."+submission.id,{method:"PATCH",body:JSON.stringify(payload)});
    else await api("submission_assignments",{method:"POST",body:JSON.stringify({submission_id:submission.id,...payload})});
    assignmentMap.set(String(submission.id),{submission_id:submission.id,assigned_admin_user_id:Number(chosen),department_key:departmentKey});
    workload.set(chosen,(workload.get(chosen)||0)+1);
    assigned++;
    try{
     await api("submission_events",{method:"POST",body:JSON.stringify({
      submission_id:Number(submission.id),actor_admin_user_id:currentAdminId,
      event_type:"staff_auto_assigned",old_status:null,new_status:null,
      note:"Automatic workload-balanced assignment to "+adminNames.get(chosen)
     })});
    }catch(logError){console.warn("Automatic assignment history could not be saved:",logError);}
   }catch(assignError){failed++;console.warn("Automatic assignment failed for submission",submission.id,assignError);}
  }
  const summary=adminLanguage==="en"
   ?("Automatic assignment complete: "+assigned+" assigned, "+skipped+" without eligible staff, "+failed+" failed. Manual reassignment remains available.")
   :( "ራስ-ሰር ምደባ ተጠናቋል፦ "+assigned+" ተመድበዋል፣ "+skipped+" ተስማሚ ባለሙያ አልተገኘላቸውም፣ "+failed+" አልተሳኩም። በእጅ ማስተካከል አሁንም ይቻላል።");
  status("autoAssignHelp",summary,failed===0);
  await loadSubmissions();
 }catch(error){
  status("autoAssignHelp",error.message||"ራስ-ሰር ምደባው አልተሳካም።");
 }finally{
  button.disabled=false;
  button.textContent=adminLanguage==="en"?"Auto-assign unassigned requests":"ባለሙያዎችን በራስ-ሰር መድብ";
 }
}
$("autoAssignSubmissions")?.addEventListener("click",autoAssignOpenSubmissions);

$("assignmentView")?.addEventListener("change",()=>loadSubmissions());

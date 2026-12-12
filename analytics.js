import { createClient } from "https://esm.sh/@neon/neon-js";
(()=>{
 const DB="https://ep-square-haze-awkf06s9.c-12.us-east-1.aws.neon.tech/enewari_city";
 const client=createClient(DB,{auth:{allowAnonymous:true}});
 const keyName="ekaAnalyticsVisitorKey";
 let visitor="";
 try{visitor=localStorage.getItem(keyName)||"";if(!visitor){visitor=crypto.randomUUID?crypto.randomUUID():"eka-"+Date.now()+"-"+Math.random().toString(36).slice(2);localStorage.setItem(keyName,visitor);}}catch(e){visitor="eka-"+Date.now()+"-"+Math.random().toString(36).slice(2);}
 const send=async event_type=>{try{const r=await client.from("site_analytics_events").insert({event_type,visitor_key:visitor});if(r.error)console.warn("EKA analytics:",r.error.message);}catch(e){console.warn("EKA analytics unavailable",e);}};
 try{const seen=sessionStorage.getItem("ekaPageViewRecorded");if(!seen){sessionStorage.setItem("ekaPageViewRecorded","1");send("page_view");}}catch(e){send("page_view");}
 const heartbeat=()=>{if(document.visibilityState==="visible")send("heartbeat");};
 heartbeat();setInterval(heartbeat,45000);document.addEventListener("visibilitychange",heartbeat);
})();
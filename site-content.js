import { createClient } from "https://esm.sh/@neon/neon-js";
const DATABASE_URL="https://ep-square-haze-awkf06s9.c-12.us-east-1.aws.neon.tech/enewari_city";
const client=createClient(DATABASE_URL,{auth:{allowAnonymous:true}});
(async()=>{
 const grid=document.getElementById("serviceGrid");
 if(!grid)return;
 try{
  const result=await client.from("site_cards").select("service_key,icon,title_am,title_en,subtitle_am,subtitle_en,description_am,description_en,is_active,sort_order").order("sort_order",{ascending:true});
  if(result.error)throw result.error;
  const rows=result.data||[];
  const byKey=new Map(rows.map(x=>[x.service_key,x]));
  const cards=[...grid.querySelectorAll("[data-service]")];
  cards.forEach(card=>{
   const item=byKey.get(card.dataset.service);
   if(!item)return;
   card.hidden=!item.is_active;card.style.display=item.is_active?"":"none";
   const lang=(localStorage.getItem("ekaSiteLanguage")||"am")==="en"?"en":"am";
   const title=card.querySelector("b"),subtitle=card.querySelector("small"),desc=card.querySelector("p"),icon=card.querySelector(".card-icon");
   if(title)title.textContent=lang==="en"?item.title_en:item.title_am;
   if(subtitle)subtitle.textContent=lang==="en"?item.subtitle_en:item.subtitle_am;
   if(desc)desc.textContent=lang==="en"?item.description_en:item.description_am;
   if(icon)icon.textContent=item.icon||"▦";
   card.style.order=String(item.sort_order||0);
  });
  const recruitmentCard=document.querySelector("[data-recruitment-card]");
  if(recruitmentCard)recruitmentCard.style.order=String(rows.reduce((max,item)=>Math.max(max,Number(item.sort_order)||0),0)+1);
  document.querySelectorAll(".quick-links [data-open]").forEach(link=>{
   const item=byKey.get(link.dataset.open);
   if(item&&!item.is_active){link.hidden=true;link.style.display="none";}
  });
 }catch(error){console.warn("EKA service card settings:",error);}
})();

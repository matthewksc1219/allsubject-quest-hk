/* v1.3.0 layout design UI: island map home, subject dashboard, mascot,
   themes, role layouts, seasonal deco, layout choice. Device-only. */
(function(){
"use strict";
if(typeof PROFILE_KEYS!=="undefined"&&!PROFILE_KEYS.includes("ui13"))PROFILE_KEYS.push("ui13","lastPos");
function ui13(){return normalizeUI13(store.get("ui13",null))}
function saveUI13(u){store.set("ui13",normalizeUI13(u));applyUI13()}
function senSafe(){try{return senGet()}catch(e){return{profiles:[],lowStim:false,sound:true}}}
function applyUI13(){
 const u=ui13(),b=document.body;
 THEMES13.forEach(th=>b.classList.toggle("theme-"+th,u.theme===th));
 LAYOUTS13.forEach(l=>b.classList.toggle("layout-"+l,u.layout===l));
 ROLES13.forEach(r=>b.classList.toggle("role-"+r,u.role===r));
 b.classList.toggle("sen-dark",u.theme==="dark"||!!senSafe().dark);
 b.classList.toggle("contrast",u.theme==="contrast"||!!store.get("contrast",false));
}
/* original mascot: little explorer with hat + backpack (inline SVG) */
function mascotSVG(size){
 return `<svg class="mascotSvg" width="${size||72}" height="${size||72}" viewBox="0 0 100 100" role="img" aria-label="${esc(t("mascotName"))}">
 <title>${esc(t("mascotName"))}</title>
 <rect x="62" y="52" width="22" height="30" rx="8" fill="#0f766e"/>
 <circle cx="46" cy="46" r="26" fill="#fde68a"/>
 <path d="M18 40 Q46 8 74 40 L80 46 Q46 34 12 46 Z" fill="#b45309"/>
 <rect x="34" y="20" width="24" height="14" rx="6" fill="#d97706"/>
 <circle cx="37" cy="48" r="3.4" fill="#1e293b"/><circle cx="55" cy="48" r="3.4" fill="#1e293b"/>
 <path d="M38 58 Q46 65 54 58" stroke="#1e293b" stroke-width="3" fill="none" stroke-linecap="round"/>
 <circle cx="29" cy="55" r="4" fill="#fca5a5" opacity=".7"/><circle cx="63" cy="55" r="4" fill="#fca5a5" opacity=".7"/>
 <path d="M28 74 Q46 64 64 74 L64 92 L28 92 Z" fill="#0f766e"/>
 <path d="M40 78 l3 6 6 1 -4.5 4 1 6.5 L40 92 l-5.5 3.5 1-6.5 -4.5-4 6-1Z" fill="#f59e0b" transform="translate(6,-4) scale(.9)"/>
 </svg>`;
}
let bubbleTimer=null;
function mascotSay(msg){
 if(!mascotVisible(ui13(),senSafe()))return;
 let el=document.getElementById("mascotBubble");
 if(!el){el=document.createElement("div");el.id="mascotBubble";el.setAttribute("aria-live","polite");document.body.appendChild(el)}
 el.innerHTML=`${mascotSVG(56)}<p>${esc(msg)}</p><button class="secondary" id="mascotClose" aria-label="✕">✕</button>`;
 el.hidden=false;
 el.querySelector("#mascotClose").onclick=()=>{el.hidden=true};
 clearTimeout(bubbleTimer);bubbleTimer=setTimeout(()=>{el.hidden=true},6000);
}
function softFx(freq){
 const u=ui13();if(!u.fxSound||senSafe().sound===false)return;
 try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  const ctx=softFx.ctx||(softFx.ctx=new AC());if(ctx.state==="suspended")ctx.resume();
  const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=freq||880;
  g.gain.value=0.035;o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+0.18);
 }catch(e){}
}
/* celebration on stars (gentle, respects toggles + reduced motion via CSS) */
const _addStar13=addStar;
addStar=function(n){_addStar13(n);if(n>0){softFx(1046);mascotSay(t("mascotWin"))}};

function todayStripHTML(){
 const u=ui13(),sen=senSafe(),season=seasonOf(new Date());
 const saved=store.get("plan",null);
 const steps=saved?planSteps({subject:saved.subject,grade,mood:sen.mood,senProfiles:sen.profiles||[]}).days[0].steps:null;
 const showMascot=mascotVisible(u,sen);
 return `<section class="todayStrip" id="todayStrip">
  ${showMascot?`<div class="mascotBox">${mascotSVG(72)}<p>${esc(t("mascotHello"))}</p></div>`:""}
  <div class="todayBox"><h3>🗓️ ${t("todaySteps")}</h3>
  ${steps?`<ol>${steps.map(s=>`<li>${esc(s.label)}（${s.mins}′）</li>`).join("")}</ol>`
    :`<p>${t("goPlan")}：📒 → 📝 → 🎮</p>`}
  <div class="row"><button id="todayPlan">🗓️ ${t("goPlan")}</button>
  <button class="secondary" id="todayMood">💛 情緒 check-in</button></div>
  ${u.season?`<p class="seasonLine" aria-label="season">${season.icon} ${esc(t(season.key))}</p>`:""}
  </div></section>`;
}
function islandMapHTML(){
 const check=store.get("check",{});
 const islands=SUBJECTS.map((s,i)=>{
  const done=NOTES[s.id].filter((_,j)=>check[s.id+"_"+j]).length;
  const d=subjectDash({checked:done,total:NOTES[s.id].length});
  const dot=d.level==="steady"?"🟢":d.level==="practising"?"🟡":"⚪";
  return `<button class="island" data-sub="${s.id}" style="--c:${s.color};--soft:${s.soft}" aria-label="${esc(s.name[lang])}">
   <span class="islandIcon" aria-hidden="true">${s.icon}</span>
   <span class="islandName">${esc(s.name[lang])}</span>
   <span class="islandDesc">${esc(s.desc)}</span>
   <span class="islandDot">${dot} ${done}/${NOTES[s.id].length}</span></button>`}).join("");
 return `<section class="islandWrap" aria-label="${esc(t("islandMap"))}">
  <svg class="mapPath" viewBox="0 0 1000 520" preserveAspectRatio="none" aria-hidden="true">
   <path d="M60 440 C220 300 180 140 380 190 S700 90 760 240 S880 430 950 360" fill="none" stroke="#0f766e" stroke-width="5" stroke-dasharray="14 16" stroke-linecap="round" opacity=".45"/>
   <circle cx="60" cy="440" r="12" fill="#f59e0b"/><path d="M950 320 l0 70 M950 322 l44 14 -44 14" stroke="#b91c1c" stroke-width="6" fill="#ef4444"/>
  </svg><div class="islandGrid">${islands}</div>
  <p class="mapHint">🧭 ${t("tapIsland")}</p></section>`;
}
function roleStripHTML(){
 const u=ui13();if(u.role==="child")return "";
 if(u.role==="parent")return `<section class="roleStrip"><h3>👨‍👩‍👧 ${t("parentHome")}</h3>
  <div class="row"><button id="roleWeekly">🗞️ ${t("goWeekly")}</button>
  <button class="secondary" id="rolePlan">🗓️ ${t("goPlan")}</button></div></section>`;
 return `<section class="roleStrip"><h3>🧑‍🏫 ${t("teacherHome")}</h3>
  <div class="row"><button id="roleCode">🧑‍🏫 ${t("goClassCode")}</button>
  <button class="secondary" id="roleRes">🌐 ${t("goResources")}</button></div></section>`;
}
function bindHome13(m){
 const go=(id,v)=>{const el=m.querySelector(id);if(el)el.onclick=()=>{view=v;render()}};
 go("#todayPlan","plan");go("#todayMood","sen");go("#roleWeekly","parent");
 go("#rolePlan","plan");go("#roleCode","classcode");
 const rr=m.querySelector("#roleRes");if(rr)rr.onclick=()=>{curSub=curSub||"chi";curTab="resources";view="subject";render()};
 m.querySelectorAll(".island[data-sub]").forEach(b=>b.onclick=()=>{
  curSub=b.dataset.sub;curTab="notes";view="subject";logRecent(sub(curSub).name[lang]);render()});
}
function subjectDashHTML(s){
 const check=store.get("check",{}),games=store.get("gamesPlayed",{}),st=store.get("wsStats",{})[s.id]||{};
 const done=NOTES[s.id].filter((_,i)=>check[s.id+"_"+i]).length;
 const d=subjectDash({checked:done,total:NOTES[s.id].length,attempts:st.attempts||0,correct:st.correct||0,games:(games[s.id]||[]).length});
 const sen=senSafe();
 const steps=planSteps({subject:s.id,grade,mood:sen.mood,senProfiles:sen.profiles||[]}).days[0].steps;
 const lvl={notStarted:"⚪ "+t("notStarted"),practising:"🟡 "+t("practising"),steady:"🟢 "+t("steady")}[d.level];
 const last=store.get("lastPos",null);
 return `<section class="subjDash" style="--c:${s.color};--soft:${s.soft}">
  <div class="dashSteps"><h3>🗓️ ${t("todaySteps")}</h3><ol>${steps.map(x=>`<li>${esc(x.label)}</li>`).join("")}</ol></div>
  <div class="dashMastery"><h3>🗺️ ${t("mastery")}</h3>
   <p class="dashPct">${done}/${d.total}・${d.pct}%</p>
   <div class="dashBar" role="img" aria-label="${d.pct}%"><span style="width:${d.pct}%"></span></div>
   <p><span class="tag" style="--c:${s.color};--soft:${s.soft}">${lvl}</span></p>
   ${last&&last.sub===s.id?`<button class="secondary" id="dashContinue">▶️ ${t("continueLast")}</button>`:""}
  </div></section>`;
}
function settings13HTML(){
 const u=ui13();
 const sel=(id,label,opts,val)=>`<label class="field">${label}<select id="${id}">${
  opts.map(([v,l])=>`<option value="${v}" ${v===val?"selected":""}>${l}</option>`).join("")}</select></label>`;
 const chk=(id,label,val)=>`<label class="field"><input type="checkbox" id="${id}" ${val?"checked":""}> ${label}</label>`;
 return `<div class="q" id="ui13Box"><h3>🎨 ${t("layoutTitle")} v1.3</h3>
 ${sel("ui13Layout",t("layoutTitle"),[["map",t("layoutMap")],["list",t("layoutList")],["big",t("layoutBig")]],u.layout)}
 ${sel("ui13Theme",t("themeTitle"),[["light",t("themeLight")],["dark",t("themeDark")],["eye",t("themeEye")],["contrast",t("themeContrast")]],u.theme)}
 ${sel("ui13Role",t("roleTitle"),[["child",t("roleChild")],["parent",t("roleParent")],["teacher",t("roleTeacher")]],u.role)}
 ${chk("ui13Mascot",t("mascotOn"),u.mascot)}
 ${chk("ui13Season",t("seasonOn"),u.season)}
 ${chk("ui13Fx",t("fxSoundOn"),u.fxSound)}
 <p>${t("mascotTitle")}・${t("seasonTitle")}・${t("fxSoundTitle")}：${lang==="en"?"saved per child profile, on this device only.":"按小朋友檔案分開儲存，只存裝置。"}</p></div>`;
}
function bindSettings13(m){
 const upd=patch=>{saveUI13({...ui13(),...patch});render()};
 const bindSel=(id,key)=>{const el=m.querySelector(id);if(el)el.onchange=()=>upd({[key]:el.value})};
 const bindChk=(id,key)=>{const el=m.querySelector(id);if(el)el.onchange=()=>upd({[key]:el.checked})};
 bindSel("#ui13Layout","layout");bindSel("#ui13Theme","theme");bindSel("#ui13Role","role");
 bindChk("#ui13Mascot","mascot");bindChk("#ui13Season","season");bindChk("#ui13Fx","fxSound");
}
const _render13=render;
render=function(){
 _render13();applyUI13();
 const m=$("#main");if(!m)return;
 m.classList.remove("pageIn");void m.offsetWidth;m.classList.add("pageIn");
 const u=ui13();
 if(view==="home"){
  const hero=m.querySelector(".hero");
  if(hero&&!document.getElementById("todayStrip")){
   const wrap=document.createElement("div");wrap.innerHTML=roleStripHTML()+todayStripHTML();
   hero.after(...wrap.childNodes);bindHome13(m);
  }
  if(u.layout==="map"){
   const grid=m.querySelector(".grid");
   if(grid&&!m.querySelector(".islandWrap")){
    const sec=document.createElement("div");sec.innerHTML=islandMapHTML();
    grid.replaceWith(sec.firstElementChild);bindHome13(m);
   }
  }
 }
 if(view==="subject"&&curSub){
  store.set("lastPos",{sub:curSub,tab:curTab});
  const s=sub(curSub),h2=m.querySelector("h2"),tabs=m.querySelector(".tabs");
  if(h2&&!h2.classList.contains("subjHead")){
   h2.classList.add("subjHead");h2.style.setProperty("--c",s.color);h2.style.setProperty("--soft",s.soft);
  }
  if(tabs&&!m.querySelector(".subjDash")){
   const sec=document.createElement("div");sec.innerHTML=subjectDashHTML(s);
   tabs.before(sec.firstElementChild);
   const cont=m.querySelector("#dashContinue");
   if(cont)cont.onclick=()=>{const last=store.get("lastPos",null);if(last)curTab=last.tab||"notes";render()};
  }
  /* note reading boxes: example / mistake / memory */
  m.querySelectorAll("article.note p").forEach(p=>{
   const tx=p.textContent;
   if(tx.startsWith(t("example")))p.classList.add("exBox");
   else if(tx.startsWith(t("mistake")))p.classList.add("mistakeBox");
   else if(tx.startsWith(t("memory")))p.classList.add("memoryBox");
   else if(tx.startsWith(t("selftest")))p.classList.add("selfBox");
  });
 }
 if(view==="settings"&&!document.getElementById("ui13Box")){
  const sec=document.createElement("section");sec.innerHTML=settings13HTML();
  m.appendChild(sec);bindSettings13(m);
 }
};
/* rest button: mascot gentle message too */
document.addEventListener("click",e=>{
 if(e.target.closest&&e.target.closest("#restBtn"))mascotSay(t("mascotRest"));
 if(e.target.closest&&e.target.closest("button"))softFx(660);
},true);
/* deep-link preview params (also used for screenshot QA) */
const _p13=new URLSearchParams(location.search);const _patch={};
if(THEMES13.includes(_p13.get("theme")))_patch.theme=_p13.get("theme");
if(LAYOUTS13.includes(_p13.get("layout")))_patch.layout=_p13.get("layout");
if(ROLES13.includes(_p13.get("role")))_patch.role=_p13.get("role");
if(Object.keys(_patch).length)saveUI13({...ui13(),..._patch});
applyUI13();
render();
})();

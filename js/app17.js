/* v1.7.0 UI: curriculum matrix view, booster cards, strand mini-game,
   merge NOTES17 into grade notes + RES17 into resources (once). */
(function(){
"use strict";
let loaded17=typeof NOTES17!=="undefined",loading17=false,merged17=false;
function merge17(){
 if(merged17||typeof NOTES17==="undefined")return;
 merged17=true;
 if(typeof window!=="undefined"&&window.NOTES14)
  for(const k in NOTES17)window.NOTES14[k]=(window.NOTES14[k]||[]).concat(NOTES17[k]);
 if(typeof RES!=="undefined"&&typeof RES17!=="undefined")
  for(const k in RES17)RES[k]=(RES[k]||[]).concat(RES17[k]);
}
function load17(){
 if(loaded17){merge17();return Promise.resolve(true)}
 if(loading17)return new Promise(r=>{
  const iv=setInterval(()=>{if(loaded17){clearInterval(iv);r(true)}},60)});
 loading17=true;
 const loadOne=src=>{
  window.__scriptPromises=window.__scriptPromises||{};
  if(window.__scriptPromises[src])
   return window.__scriptPromises[src].then(()=>true).catch(()=>false);
  const p=new Promise((res,rej)=>{
   const s=document.createElement("script");s.src=src;
   s.onload=()=>res(true);s.onerror=()=>rej(new Error(src));
   document.head.appendChild(s)});
  window.__scriptPromises[src]=p;
  return p.then(()=>true).catch(()=>false)};
 return (async()=>{
  if(typeof window.NOTES14==="undefined")await loadOne("js/data14-notes.js");
  const ok=await loadOne("js/data17.js");
  loaded17=ok;loading17=false;if(ok)merge17();return ok})();
}
const NEED17=["subject","search","curriculum","parent","plan","boost"];
function notesAll17(){
 /* NOTES14 may already include NOTES17 after merge; de-dupe by title+grade */
 const g14={},g17=(typeof NOTES17!=="undefined")?NOTES17:{};
 const seen=new Set();
 for(const k in (window.NOTES14||{})){
  g14[k]=(window.NOTES14[k]||[]).filter(n=>{
   const key=k+"|"+n[0]+"|"+n[1];
   if((g17[k]||[]).some(x=>x[0]===n[0]&&x[1]===n[1]))return false;
   if(seen.has(key))return false;seen.add(key);return true});
 }
 return{band:NOTES,grade14:g14,grade17:g17};
}
window.__notesAll17=notesAll17;
let currSub17="chi",currGrade17=null;
function curriculumHTML(){
 const notes=notesAll17();
 const cells=curriculumMatrix17(notes);
 const cov=coverage17(cells);
 if(!currGrade17)currGrade17=grade;
 const s=sub(currSub17);
 const mine=cells.filter(c=>c.sub===currSub17&&c.grade===currGrade17);
 const stIcon={existing:"✅",new:"🆕",missing:"⬜"};
 const stTxt={existing:t("currExisting"),new:t("currNew"),missing:t("currMissing")};
 return `<h2>🧭 ${t("currTitle")}</h2><p>${t("currNote")}</p>
 <div class="q"><b>${t("currCoverage")}：${cov.withNotes}/${cov.total} ${t("currCells")}（${cov.pct}%）</b>
 <br>✅ ${t("currExisting")} ${cov.existing}・🆕 ${t("currNew")} ${cov.fresh}・⬜ ${t("currMissing")} ${cov.missing}
 <br>📒 ${cov.withNotes}/${cov.total}・🃏 ${cov.flashCells}/${cov.total}・🎮 ${cov.gameCells}/${cov.total}・📝 ${cov.worksheetCells}/${cov.total}</div>
 <div class="row"><label>${lang==="en"?"Subject":"科目"}<select id="currSub17">
  ${SUBJECTS.map(x=>`<option value="${x.id}" ${x.id===currSub17?"selected":""}>${x.icon} ${esc(x.name[lang])}</option>`).join("")}</select></label>
 <label>${t("grade")}<select id="currGrade17">
  ${[1,2,3,4,5,6].map(g=>`<option value="${g}" ${g===currGrade17?"selected":""}>P${g}</option>`).join("")}</select></label></div>
 <h3>${s.icon} ${esc(s.name[lang])} P${currGrade17}</h3>
 ${mine.map((c,i)=>`<article class="note" style="--c:${s.color}">
  <span class="tag" style="--c:${s.color};--soft:${s.soft}">${stIcon[c.status]} ${stTxt[c.status]}</span>
  <h3>${esc(c.strand)}</h3>
  <svg role="img" aria-label="${esc(c.strand)} ${lang==="en"?"diagram":"圖解"}" width="100%" height="64" viewBox="0 0 320 64" style="max-width:100%">
   <rect x="2" y="2" width="316" height="60" rx="14" fill="${s.soft}"/>
   <circle cx="42" cy="32" r="22" fill="${s.color}"/>
   <text x="42" y="40" text-anchor="middle" font-size="22" fill="#fff">${s.icon}</text>
   <text x="76" y="30" font-size="16" font-weight="700" fill="#1f2937">${esc(c.strand)}</text>
   <text x="76" y="50" font-size="13" fill="#475569">📒${c.noteCount} 🃏 🎮 📝 🌐</text></svg>
  <p>📒 ${c.noteCount}・🃏 ${c.noteCount?"✅":"⬜"}・🎮 ${c.noteCount?"✅":"⬜"}・📝 ✅・🌐 ✅</p>
  ${c.old.concat(c.fresh).map(n=>`<p>・${esc(n.title)}${n.src==="v17"?" 🆕":""}</p>`).join("")}
  <div class="row">
   <button class="secondary currNotes17" data-i="${i}">📒 ${t("currNotes")}</button>
   ${c.noteCount?`<button class="secondary currFlash17" data-i="${i}">🃏 ${t("currFlashAll")}</button>
   <button class="secondary currPlay17" data-i="${i}">🎮 ${t("currPlay")}</button>`:""}
   <button class="secondary currWs17" data-i="${i}">📝 ${t("currWorksheet")}</button>
   <button class="secondary currRes17" data-i="${i}">🌐 ${t("resources")}</button>
  </div><div class="currGame17" id="currGame17-${i}"></div></article>`).join("")}
 <details class="q"><summary>⬜ ${t("currQueue")}（${cov.missing}）</summary>
 ${SUBJECTS.map(x=>{const b=cov.bySub[x.id];
  return `<p><b>${x.icon} ${esc(x.name[lang])}</b> ${b.covered}/${b.total}`+
   (b.missing.length?"<br>"+b.missing.map(esc).join("、"):" ✅")+"</p>"}).join("")}
 </details>`;
}
function bindCurriculum17(m){
 const notes=notesAll17();
 const cells=curriculumMatrix17(notes)
  .filter(c=>c.sub===currSub17&&c.grade===currGrade17);
 const s=sub(currSub17);
 const selS=m.querySelector("#currSub17"),selG=m.querySelector("#currGrade17");
 if(selS)selS.onchange=()=>{currSub17=selS.value;render()};
 if(selG)selG.onchange=()=>{currGrade17=+selG.value;render()};
 m.querySelectorAll(".currNotes17").forEach(b=>b.onclick=()=>{
  curSub=currSub17;grade=currGrade17;store.set("grade",grade);
  curTab="notes";view="subject";render()});
 m.querySelectorAll(".currWs17").forEach(b=>b.onclick=()=>{
  curSub=currSub17;grade=currGrade17;store.set("grade",grade);
  curTab="worksheet";view="subject";render()});
 m.querySelectorAll(".currRes17").forEach(b=>b.onclick=()=>{
  curSub=currSub17;grade=currGrade17;store.set("grade",grade);
  curTab="resources";view="subject";render()});
 m.querySelectorAll(".currFlash17").forEach(b=>b.onclick=()=>{
  const c=cells[+b.dataset.i];
  cellNotes17(notes,c.sub,c.grade,c.strand).forEach(n=>
   addReview({front:s.name[lang]+"・"+c.strand+"："+n.title+" — "+n.selfQ,
    back:n.selfA+"。"+n.points,src:"note"}));
  b.textContent="🃏 "+t("done")});
 m.querySelectorAll(".currPlay17").forEach(b=>b.onclick=()=>{
  const i=+b.dataset.i,c=cells[i];
  const qs=strandGame17(cellNotes17(notes,c.sub,c.grade,c.strand),
   subjectPool17(notes,c.sub),c.sub+c.grade+c.strand);
  const box=m.querySelector("#currGame17-"+i);
  let qi=0;
  const draw=()=>{
   if(qi>=qs.length){box.innerHTML=
    `<div class="feedback">⭐ ${t("correct")} 🎮 ${esc(c.strand)}</div>`;
    addStar(1);return}
   const q=qs[qi];
   box.innerHTML=`<div class="q"><h4>🎮 ${t("strandGame")}・${esc(c.strand)}（${qi+1}/${qs.length}）</h4>
    <p>${t("strandGameNote")}</p><p><b>${esc(q.q)}</b></p>
    ${q.options.map(o=>`<button class="opt sgOpt17" data-v="${esc(o)}">${esc(o)}</button>`).join("")}
    <div class="fb sgFb17" aria-live="polite"></div></div>`;
   box.querySelectorAll(".sgOpt17").forEach(o=>o.onclick=()=>{
    const fb=box.querySelector(".sgFb17");
    if(o.dataset.v===q.answer){qi++;draw()}
    else fb.innerHTML=`<div class="feedback gentle">${t("tryagain")} 💡 ${esc(q.hint)}</div>`});
  };
  draw();
 });
}
function injectBooster17(m){
 if(view!=="subject"||curTab!=="notes"||!loaded17)return;
 if(document.getElementById("booster17"))return;
 const b=(typeof BOOST17!=="undefined")&&BOOST17[curSub];
 if(!b)return;
 const s=sub(curSub);
 const sec=document.createElement("section");sec.id="booster17";
 sec.innerHTML=`<article class="note" style="--c:${s.color}">
  <span class="tag" style="--c:${s.color};--soft:${s.soft}">🚀 ${t("booster")}</span>
  <h3>${esc(b.title)}</h3>
  <ul>${b.items.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
  <p class="feedback gentle">💛 ${esc(b.tip)}</p></article>`;
 m.appendChild(sec);
}
const _render17=render;
render=function(){
 if(NEED17.includes(view)&&!loaded17){
  _render17();load17().then(ok=>{if(ok&&NEED17.includes(view))render()});
  return;
 }
 if(view==="curriculum"){
  renderHead();
  const m=$("#main");m.innerHTML=curriculumHTML();bindCurriculum17(m);
  if(typeof injectSEN==="function")injectSEN();
  addNav17();m.focus({preventScroll:true});window.scrollTo(0,0);return;
 }
 _render17();addNav17();
 const m=$("#main");injectBooster17(m);
 if(view==="home"&&!document.getElementById("v17Home")){
  const sec=document.createElement("section");sec.id="v17Home";
  sec.innerHTML=`<h2>✨ v1.7</h2><div class="grid">
   <button class="card" id="goCurr17"><h3>🧭 ${t("curriculum")}</h3>
   <p>${t("currTitle")}</p></button></div>`;
  m.appendChild(sec);
  sec.querySelector("#goCurr17").onclick=()=>{view="curriculum";render()};
 }
};
function addNav17(){
 const nav=$("#mainNav");if(!nav)return;
 if(!nav.querySelector('[data-view="curriculum"]')){
  const b=document.createElement("button");b.dataset.view="curriculum";
  b.textContent="🧭 "+t("curriculum");
  if(view==="curriculum")b.setAttribute("aria-current","page");
  b.onclick=()=>{view="curriculum";render()};nav.appendChild(b)}
}
const _nav17=$("#mainNav");
if(_nav17)new MutationObserver(()=>addNav17()).observe(_nav17,{childList:true});
const _p17=new URLSearchParams(location.search);
if(_p17.get("view")==="curriculum")view="curriculum";
render();
})();

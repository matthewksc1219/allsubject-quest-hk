/* v1.5.0 UI: slim first screen, reading, solver, lab, writing, co-op,
   backup QR migration, term pack, phonetic search, device fixes. */
(function(){
"use strict";
if(typeof PROFILE_KEYS!=="undefined")["coop15","labLog15","writeDraft15"].forEach(k=>{
 if(!PROFILE_KEYS.includes(k))PROFILE_KEYS.push(k)});
const band15=()=>bandOf(grade);
function hintBtn15(hints){let i=0;return()=>hints[Math.min(i++,hints.length-1)]}

/* ---- 2. Reading comprehension ---- */
let readSel15=null,readSeg15=0;
function readingHTML(){
 const list=READING15.filter(p=>p.band===band15());
 const all=list.length?list:READING15;
 if(!readSel15||!all.some(p=>p.id===readSel15))readSel15=all[0].id;
 const p=READING15.find(x=>x.id===readSel15);
 const sen=typeof senGet==="function"?senGet():{profiles:[]};
 const seg=(sen.profiles||[]).includes("short")||(sen.profiles||[]).includes("calm");
 const paras=seg?p.paras.slice(0,readSeg15+1):p.paras;
 return `<h2>📖 ${t("reading")}・P${grade} ${band15()}</h2>
 <div class="row">${READING15.map(x=>`<button class="secondary readPick15" data-id="${x.id}" aria-pressed="${x.id===p.id}">${x.lang==="chi"?"中文":"English"} ${x.band}：${esc(x.title)}</button>`).join("")}</div>
 <article class="note" id="readPassage15"><h3>${esc(p.title)}</h3>
 ${paras.map((para,i)=>`<p class="readPara15">${esc(para)} <button class="secondary readParaBtn15" data-i="${i}">🔊 ${t("readPara")}</button></p>`).join("")}
 ${seg&&readSeg15<p.paras.length-1?`<button id="readNext15">${t("nextPara")} ▶️</button><p>${t("segRead")}</p>`:""}
 <h4>🔤 ${t("vocab")}</h4><ul>${p.vocab.map(([w,m])=>`<li><b>${esc(w)}</b>：${esc(m)}</li>`).join("")}</ul></article>
 <h3>❓ ${t("readQ")}</h3>
 ${p.qs.map((q,qi)=>`<div class="q"><p><b>${qi+1}.</b> ${esc(q.q)}</p>
  ${q.options.map(o=>`<button class="opt readOpt15" data-q="${qi}" data-v="${esc(o)}">${esc(o)}</button>`).join("")}
  <div class="row"><button class="secondary readHint15" data-q="${qi}">💡 ${t("hint")}</button></div>
  <div class="fb" id="readFb15_${qi}" aria-live="polite"></div></div>`).join("")}
 <div class="row"><button class="secondary" id="readRest15">🌿 ${t("rest")}</button></div>`;
}
function bindReading15(m){
 const p=READING15.find(x=>x.id===readSel15);
 m.querySelectorAll(".readPick15").forEach(b=>b.onclick=()=>{readSel15=b.dataset.id;readSeg15=0;render()});
 m.querySelectorAll(".readParaBtn15").forEach(b=>b.onclick=()=>
  speakQueue([p.paras[+b.dataset.i]],p.lang==="eng"?"en":"zh-HK"));
 const nx=m.querySelector("#readNext15");if(nx)nx.onclick=()=>{readSeg15++;render()};
 const hintFns=p.qs.map(q=>hintBtn15(q.hints));
 m.querySelectorAll(".readHint15").forEach(b=>b.onclick=()=>{
  m.querySelector("#readFb15_"+b.dataset.q).innerHTML=
   `<div class="feedback gentle">💡 ${esc(hintFns[+b.dataset.q]())}</div>`});
 m.querySelectorAll(".readOpt15").forEach(b=>b.onclick=()=>{
  const q=p.qs[+b.dataset.q],fb=m.querySelector("#readFb15_"+b.dataset.q);
  if(b.dataset.v===q.answer){fb.innerHTML=`<div class="feedback">⭐ ${t("correct")}</div>`;addStar(1);logRecent(t("reading")+"："+p.title)}
  else{fb.innerHTML=`<div class="feedback gentle">${t("tryagain")} 💡 ${esc(q.hints[0])}</div>`;
   addReview({front:t("reading")+"《"+p.title+"》："+q.q,back:q.answer,src:"reading"})}});
 const r=m.querySelector("#readRest15");if(r)r.onclick=()=>{view="sen";render()};
}

/* ---- 3. Math step solver ---- */
let solveSel15=null,solveStep15=0,solveWrong15=false;
function solveHTML(){
 const list=SOLVE15.filter(x=>x.band===band15());
 const all=list.length?list:SOLVE15;
 if(!solveSel15||!all.some(x=>x.id===solveSel15)){solveSel15=all[0].id;solveStep15=0}
 const prob=SOLVE15.find(x=>x.id===solveSel15);
 const done=solveStep15>=prob.steps.length;
 const st=done?null:prob.steps[solveStep15];
 return `<h2>🧮 ${t("solve")}・P${grade} ${band15()}</h2><p>${t("solveIntro")}</p>
 <div class="row">${all.map((x,i)=>`<button class="secondary solvePick15" data-id="${x.id}" aria-pressed="${x.id===prob.id}">${i+1}. ${x.band}</button>`).join("")}</div>
 <div class="q" id="solveBox15"><p style="font-size:1.2rem"><b>${esc(prob.text)}</b></p>
 ${done?`<div class="feedback">⭐ ${t("correct")} ${esc(prob.steps[2].answer)}</div>
   <button id="solveNext15">▶️ ${t("nextPara")}</button>`
  :`<p>${t("stepOf").replace("{a}",solveStep15+1).replace("{b}",prob.steps.length)}</p>
   <p><b>${esc(st.ask)}</b></p>
   ${st.options.map(o=>`<button class="opt solveOpt15" data-v="${esc(o)}">${esc(o)}</button>`).join("")}
   <div class="row"><button class="secondary" id="solveHint15">💡 ${t("hint")}</button>
   <button class="secondary" id="solveRest15">🌿 ${t("rest")}</button></div>
   <div class="fb" id="solveFb15" aria-live="polite"></div>`}
 </div>`;
}
function bindSolve15(m){
 const prob=SOLVE15.find(x=>x.id===solveSel15);
 m.querySelectorAll(".solvePick15").forEach(b=>b.onclick=()=>{solveSel15=b.dataset.id;solveStep15=0;solveWrong15=false;render()});
 const nx=m.querySelector("#solveNext15");
 if(nx)nx.onclick=()=>{const all=SOLVE15.filter(x=>x.band===band15());
  const i=all.findIndex(x=>x.id===solveSel15);solveSel15=all[(i+1)%all.length].id;solveStep15=0;render()};
 const hint=m.querySelector("#solveHint15");
 if(hint)hint.onclick=()=>{m.querySelector("#solveFb15").innerHTML=
  `<div class="feedback gentle">💡 ${esc(prob.steps[solveStep15].hint)}</div>`};
 const rest=m.querySelector("#solveRest15");if(rest)rest.onclick=()=>{view="sen";render()};
 m.querySelectorAll(".solveOpt15").forEach(b=>b.onclick=()=>{
  const st=prob.steps[solveStep15],fb=m.querySelector("#solveFb15");
  if(b.dataset.v===st.answer){
   solveStep15++;
   if(solveStep15>=prob.steps.length){addStar(2);logRecent(t("solve"))}
   render();
  }else{
   fb.innerHTML=`<div class="feedback gentle">${t("tryagain")} 💡 ${esc(st.hint)}</div>`;
   if(!solveWrong15){solveWrong15=true;
    const stats=store.get("wsStats",{});const s=stats.math||{attempts:0,correct:0,errors:{}};
    s.attempts++;s.errors[st.errorType]=(s.errors[st.errorType]||0)+1;
    stats.math=s;store.set("wsStats",stats);
    addReview({front:t("solve")+"："+prob.text,back:prob.steps[2].answer,src:"solve"})}
  }});
}

/* ---- 4. Science virtual labs ---- */
let labSel15="plant",labVars15={};
function labHTML(){
 const lab=LABS15.find(x=>x.id===labSel15)||LABS15[0];
 lab.vars.forEach(v=>{if(labVars15[lab.id+"_"+v.k]==null)labVars15[lab.id+"_"+v.k]=v.def});
 const vals={};lab.vars.forEach(v=>vals[v.k]=labVars15[lab.id+"_"+v.k]);
 const r=simulateLab(lab.id,vals);
 return `<h2>🔬 ${t("lab")}</h2><p>${t("labIntro")}</p>
 <div class="row">${LABS15.map(x=>`<button class="secondary labPick15" data-id="${x.id}" aria-pressed="${x.id===lab.id}">${x.icon} ${esc(x.name)}</button>`).join("")}</div>
 <div class="q" id="labBox15"><h3>${lab.icon} ${esc(lab.name)}</h3>
 <p class="feedback gentle">⚠️ ${t("labSafety")}：${esc(lab.safety)}</p>
 ${lab.vars.map(v=>`<label class="field">${esc(v.label)}：<output id="labOut_${v.k}">${vals[v.k]}</output>
  <input type="range" class="labVar15" data-k="${v.k}" min="${v.min}" max="${v.max}" step="1" value="${vals[v.k]}" style="width:100%"></label>`).join("")}
 <div class="row"><button id="labRun15">▶️ ${t("runLab")}</button></div>
 <div id="labResult15" aria-live="polite">
  <p><b>${esc(String(r.value))}</b> ${esc(r.unit)}</p>
  <p>👀 ${t("observe")}：${esc(r.observe)}</p>
  <p>🧠 ${t("conclusion")}：${esc(r.conclusion)}</p>
  <p>${esc(lab.note)}</p></div>
 <label class="field">${t("myConclusion")}<textarea id="labMine15" rows="2">${esc(store.get("labLog15",{})[lab.id]||"")}</textarea></label>
 <button class="secondary" id="labSave15">💾 ${t("done")}</button></div>`;
}
function bindLab15(m){
 const lab=LABS15.find(x=>x.id===labSel15)||LABS15[0];
 m.querySelectorAll(".labPick15").forEach(b=>b.onclick=()=>{labSel15=b.dataset.id;render()});
 m.querySelectorAll(".labVar15").forEach(inp=>inp.oninput=()=>{
  labVars15[lab.id+"_"+inp.dataset.k]=+inp.value;
  const o=m.querySelector("#labOut_"+inp.dataset.k);if(o)o.textContent=inp.value});
 const run=m.querySelector("#labRun15");
 if(run)run.onclick=()=>{render();addStar(1);logRecent(t("lab")+"："+lab.name)};
 const save=m.querySelector("#labSave15");
 if(save)save.onclick=()=>{const log=store.get("labLog15",{});
  log[lab.id]=m.querySelector("#labMine15").value.slice(0,300);
  store.set("labLog15",log);save.textContent="💾 "+t("done")};
}

/* ---- 5. Writing studio ---- */
let writeLang15="chi";
function writingHTML(){
 const w=WRITING15[writeLang15];
 const draft=store.get("writeDraft15",{})[writeLang15]||"";
 return `<h2>✏️ ${t("writing")}</h2><p>${t("writingIntro")}</p>
 <div class="row"><button class="secondary writeLang15" data-l="chi" aria-pressed="${writeLang15==="chi"}">中文</button>
 <button class="secondary writeLang15" data-l="eng" aria-pressed="${writeLang15==="eng"}">English</button></div>
 <div class="q" id="writeBox15">
 <h3>${t("openers")}</h3><div class="row">${w.openers.map(o=>`<button class="secondary writeIns15" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>
 <h3>${t("connectors")}</h3><div class="row">${w.connectors.map(o=>`<button class="secondary writeIns15" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>
 <h3>${t("paraGuide")}</h3><ol>${w.paras.map(p=>`<li>${esc(p)}</li>`).join("")}</ol>
 <label class="field">${t("essay")}<textarea id="writeText15" rows="6">${esc(draft)}</textarea></label>
 <div class="row"><button id="writeCheck15">✅ ${t("checkWrite")}</button>
 <button class="secondary" id="writeAI15">🤖 ${t("sendAIWrite")}</button></div>
 <div id="writeFb15" aria-live="polite"></div></div>`;
}
function bindWriting15(m){
 m.querySelectorAll(".writeLang15").forEach(b=>b.onclick=()=>{writeLang15=b.dataset.l;render()});
 const ta=m.querySelector("#writeText15");
 m.querySelectorAll(".writeIns15").forEach(b=>b.onclick=()=>{
  ta.value+=b.dataset.v;ta.focus();saveDraft15()});
 function saveDraft15(){const d=store.get("writeDraft15",{});
  d[writeLang15]=ta.value.slice(0,4000);store.set("writeDraft15",d)}
 ta.oninput=saveDraft15;
 m.querySelector("#writeCheck15").onclick=()=>{
  const r=checkWriting(ta.value,writeLang15);
  m.querySelector("#writeFb15").innerHTML=`<div class="feedback">
   ${writeLang15==="eng"?`Words: ${r.words}`:`字數：${r.chars}`}・${lang==="en"?"Sentences":"句子"}：${r.sentences}
   <ul>${r.tips.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`;
  if(r.sentences>=2)addStar(1)};
 m.querySelector("#writeAI15").onclick=()=>{
  saveDraft15();mode="advanced";store.set("mode",mode);view="ai";render();
  setTimeout(()=>{const e=$("#essayText");if(e)e.value=ta.value},60)};
}

/* ---- 6. Co-op play ---- */
function coopHTML(){
 const st=store.get("coop15",{turn:0,done:0,total:6,sharedStars:0});
 const nx=coopNext(st);
 const prob=SOLVE15[st.done%SOLVE15.length];
 const q=prob?prob.steps[2]:null;
 return `<h2>🤝 ${t("coop")}</h2><p>${t("coopIntro")}</p>
 <div class="q" id="coopBox15">
 <p>⭐ ${st.sharedStars}・${st.done}/${st.total}</p>
 ${nx.finished?`<div class="feedback">🎉 ${t("coopDone")}：⭐ ${st.sharedStars}</div>
   <button id="coopReset15">🔄 ${t("start")}</button>`
  :`<p style="font-size:1.25rem"><b>${t("playerTurn").replace("{p}",t(nx.player===0?"player1":"player2"))}</b></p>
   <p>${esc(prob.text)}</p><p>${esc(q.ask)}</p>
   ${q.options.map(o=>`<button class="opt coopOpt15" data-v="${esc(o)}">${esc(o)}</button>`).join("")}
   <div class="fb" id="coopFb15" aria-live="polite"></div>`}
 </div>`;
}
function bindCoop15(m){
 const reset=m.querySelector("#coopReset15");
 if(reset)reset.onclick=()=>{store.set("coop15",{turn:0,done:0,total:6,sharedStars:0});render()};
 m.querySelectorAll(".coopOpt15").forEach(b=>b.onclick=()=>{
  const st=store.get("coop15",{turn:0,done:0,total:6,sharedStars:0});
  const prob=SOLVE15[st.done%SOLVE15.length];
  const correct=b.dataset.v===prob.steps[2].answer;
  const next=coopAnswer(st,correct);store.set("coop15",next);
  if(correct){addStar(1);render()}
  else m.querySelector("#coopFb15").innerHTML=
   `<div class="feedback gentle">${t("tryagain")} 💡 ${esc(prob.steps[2].hint)}（${t("playerTurn").replace("{p}",t(next.turn%2===0?"player1":"player2"))}）</div>`;
 });
}

/* ---- 7+8. Backup QR + term pack (parent/settings injection) ---- */
function storageObj15(){const o={};Object.keys(localStorage).forEach(k=>o[k]=localStorage.getItem(k));return o}
function backupBox15HTML(){
 return `<div class="q" id="backup15"><h3>📷 ${t("backupQR")}</h3><p>${t("backupQRNote")}</p>
 <div class="row"><button id="makeQR15">${t("makeQR")}</button>
 <button class="secondary" id="exportFile15">${t("exportB")}（JSON）</button></div>
 <div id="qrOut15" aria-live="polite"></div>
 <label class="field">${t("pasteQR")}<textarea id="importText15" rows="3"></textarea></label>
 <div class="row"><button class="secondary" id="previewImport15">${t("previewImport")}</button></div>
 <div id="importOut15" aria-live="polite"></div></div>
 <div class="q" id="termPack15"><h3>🗓️ ${t("termPack")}</h3><p>${t("termPackNote")}</p>
 <div class="row"><label>${t("termPack")}<select id="termSel15">
 ${TERMS15.map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join("")}</select></label>
 <button id="makeTerm15">🖨️ ${t("makeTermPack")}</button></div></div>`;
}
async function bindBackup15(m){
 const make=m.querySelector("#makeQR15");if(!make)return;
 make.onclick=async()=>{
  const text=backupQRText15(storageObj15());
  const out=m.querySelector("#qrOut15");
  if(text.length>2200){out.innerHTML=`<p class="feedback gentle">${t("qrTooBig")}</p>
   <textarea rows="3" readonly style="width:100%">${esc(text)}</textarea>`;return}
  if(typeof qrcode==="undefined"&&typeof ensureLazy14==="function"){
   try{await ensureLazy14("classcode")}catch(e){}}
  const svg=(typeof qrSVG==="function")?qrSVG(text):"";
  out.innerHTML=svg+`<label class="field">${t("backupQR")}<textarea rows="3" readonly style="width:100%">${esc(text)}</textarea></label>`;
 };
 m.querySelector("#exportFile15").onclick=()=>{
  const data=makeBackup15(storageObj15());
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));
  a.download="allsubjectquest-backup-v1.6.0.json";a.click()};
 let pending15=null;
 m.querySelector("#previewImport15").onclick=()=>{
  pending15=parseBackupQR15(m.querySelector("#importText15").value);
  const out=m.querySelector("#importOut15");
  if(!pending15){out.innerHTML=`<p class="feedback gentle">${t("codeInvalid")}</p>`;return}
  const pv=backupPreview15(pending15);
  out.innerHTML=`<div class="feedback"><b>${t("importPreview")}</b>：${esc(pv.format)}・v${esc(pv.version)}・${pv.count} ${lang==="en"?"items":"項"}
   <br>${esc(pv.keys.join("、"))}<br>⭐ ${pv.hasStars?"✓":"—"}・👥 ${pv.hasProfiles?"✓":"—"}
   <br>🔒 AI Key／錄音：${lang==="en"?"excluded":"已剔除"}</div>
   <button id="confirmImport15">${t("confirmImport")}</button>`;
  m.querySelector("#confirmImport15").onclick=()=>{
   for(const k in pending15.data){
    if(BACKUP_STRIP15.test(k))continue;
    localStorage.setItem("pq_"+k,JSON.stringify(pending15.data[k]))}
   alert(t("done"));location.reload()};
 };
 m.querySelector("#makeTerm15").onclick=()=>{
  const plan=termPackPlan15(m.querySelector("#termSel15").value,grade,SUBJECTS.map(s=>s.id));
  const band=band15();
  const html=plan.sections.map(sec=>{
   const s=sub(sec.sub);
   if(sec.kind==="notes"){const n=NOTES[sec.sub].find(x=>x[0]===band)||NOTES[sec.sub][0];
    return `<h2>${s.icon} ${esc(s.name[lang])}：${esc(n[1])}</h2><p>${esc(n[2])}</p><p><b>${t("example")}：</b>${esc(n[3])}</p>`}
   if(sec.kind==="worksheet"){const ws=genWorksheet({subject:sec.sub,grade,diff:2,count:5,type:"mc",seed:plan.term+sec.sub,bank:BANK});
    return `<h2>📝 ${esc(s.name[lang])} ${t("worksheet")}</h2>`+ws.map((q,i)=>
     `<p>${i+1}. ${esc(q.q)}<br>${(q.options||[]).map((o,j)=>"ABCD"[j]+". "+esc(o)).join("　")}</p>`).join("")+
     `<p><b>${t("answers")}：</b>${ws.map((q,i)=>(i+1)+". "+esc(q.answer)).join("；")}</p>`}
   const n=NOTES[sec.sub][0];
   return `<div class="printCard"><p><b>🃏 ${esc(s.name[lang])}：${esc(n[6])}</b></p><p>${esc(n[7])}</p></div>`;
  }).join("");
  $("#printArea").innerHTML=`<h1>🗓️ ${t("termPack")}・${esc(plan.term)}・P${grade}</h1><p>${esc(plan.note)}</p>${html}`;
  window.print()};
}

/* ---- 9. Phonetic search augmentation ---- */
function bindSearch15(m){
 const inp=m.querySelector("#searchIn");if(!inp||inp.dataset.v15)return;
 inp.dataset.v15="1";
 const scope=m.querySelector("p");if(scope)scope.textContent=t("searchScope15");
 const box=document.createElement("div");box.id="phonOut15";
 inp.closest("label").after(box);
 inp.addEventListener("input",()=>{
  const hits=searchPhonetic15(inp.value);
  box.innerHTML=hits.length?`<h3>🔤 ${t("searchPhon")}</h3>`+hits.map(e=>
   `<div class="q"><b>${esc(e.word)}</b>・粵拼 ${esc(e.jyutping)}・拼音 ${esc(e.pinyin)}・${esc(e.en)}</div>`).join(""):"";
 });
}

/* ---- routing + nav + home cards ---- */
const own15={reading:[readingHTML,bindReading15],solve:[solveHTML,bindSolve15],
 lab:[labHTML,bindLab15],writing:[writingHTML,bindWriting15],coop:[coopHTML,bindCoop15]};
function addNav15(){
 const nav=$("#mainNav");if(!nav)return;
 [["reading","📖 "+t("reading")],["solve","🧮 "+t("solve")],["lab","🔬 "+t("lab")],
  ["writing","✏️ "+t("writing")],["coop","🤝 "+t("coop")]].forEach(([v,l])=>{
  if(!nav.querySelector(`[data-view="${v}"]`)){
   const b=document.createElement("button");b.dataset.view=v;b.textContent=l;
   if(view===v)b.setAttribute("aria-current","page");
   b.onclick=()=>{view=v;render()};nav.appendChild(b)}});
}
const _render15=render;
render=function(){
 const m=$("#main");
 if(own15[view]){renderHead();m.innerHTML=own15[view][0]();own15[view][1](m);
  injectSEN();addNav15();m.focus({preventScroll:true});window.scrollTo(0,0);return}
 _render15();addNav15();
 if(view==="home"&&!document.getElementById("v15Home")){
  const sec=document.createElement("section");sec.id="v15Home";
  sec.innerHTML=`<h2>✨ v1.5</h2><div class="grid">
   ${[["reading","📖",t("reading")],["solve","🧮",t("solve")],["lab","🔬",t("lab")],
      ["writing","✏️",t("writing")],["coop","🤝",t("coop")]]
    .map(([v,i,l])=>`<button class="card v15Go" data-v="${v}"><h3>${i} ${l}</h3></button>`).join("")}
   </div>`;
  m.appendChild(sec);
  $$(".v15Go").forEach(b=>b.onclick=()=>{view=b.dataset.v;render()});
 }
 if((view==="parent"||view==="settings")&&!document.getElementById("backup15")){
  const sec=document.createElement("section");sec.innerHTML=backupBox15HTML();
  m.appendChild(sec);bindBackup15(m);
 }
 if(view==="search")bindSearch15(m);
};
/* update bar: slim + closable (device fix) */
const ub=$("#updateBar");
if(ub)new MutationObserver(()=>{
 if(ub.hidden||ub.querySelector("#updClose15"))return;
 const c=document.createElement("button");c.id="updClose15";c.className="secondary";
 c.textContent="✕";c.setAttribute("aria-label",t("updateClose"));
 c.onclick=()=>{ub.hidden=true;store.set("skipVersion",ub.dataset.version||"1.7.1")};
 ub.appendChild(c);
}).observe(ub,{childList:true,attributes:true,attributeFilter:["hidden"]});
/* nav completeness guard: renderHead() rebuilds base nav on star gain,
   wiping later-added entries (found in v1.5 full audit). Restore any missing. */
const NAV15=[["mastery","🗺️ ","mastery"],["classcode","🧑‍🏫 ","classCode"],
 ["transition","🌱 ","transition"],["readalong","🎧 ","readalong"],
 ["quests","🧭 ","quests"],["mistakes","📕 ","mistakes"],["project","📽️ ","project"],
 ["reading","📖 ","reading"],["solve","🧮 ","solve"],["lab","🔬 ","lab"],
 ["writing","✏️ ","writing"],["coop","🤝 ","coop"]];
let navGuardBusy=false;
function ensureNav15(){
 const nav=$("#mainNav");if(!nav||navGuardBusy)return;navGuardBusy=true;
 try{NAV15.forEach(([v,icon,key])=>{
  if(!nav.querySelector(`[data-view="${v}"]`)){
   const b=document.createElement("button");b.dataset.view=v;b.textContent=icon+t(key);
   if(view===v)b.setAttribute("aria-current","page");
   b.onclick=()=>{view=v;render()};nav.appendChild(b)}});
  if(typeof injectSEN==="function")injectSEN();
 }finally{navGuardBusy=false}
}
const _navEl=$("#mainNav");
if(_navEl)new MutationObserver(()=>ensureNav15()).observe(_navEl,{childList:true});
ensureNav15();
const _p15=new URLSearchParams(location.search);
if(own15[_p15.get("view")])view=_p15.get("view");
render();
})();

/* v1.4.0 UI: typed worksheets, grade notes, read-along recording, quests,
   mistake book, classroom projection, parent guides, feedback, lazy load.
   Device-only; recordings never uploaded; no scoring of voice. */
(function(){
"use strict";
if(typeof PROFILE_KEYS!=="undefined")["questDone","mistakeMeta","readPrefs"].forEach(k=>{
 if(!PROFILE_KEYS.includes(k))PROFILE_KEYS.push(k)});
/* ---------- lazy loading (item 9) ---------- */
const _loaded14=new Set();
function loadScript14(src){
 window.__scriptPromises=window.__scriptPromises||{};
 if(window.__scriptPromises[src])return window.__scriptPromises[src].then(()=>{_loaded14.add(src)});
 const p=new Promise((res,rej)=>{
 if(_loaded14.has(src))return res();
 if(src.includes("data14-notes")&&typeof window.NOTES14!=="undefined"){_loaded14.add(src);return res()}
 if(src.includes("data14-content")&&typeof window.TYPED14!=="undefined"){_loaded14.add(src);return res()}
 const s=document.createElement("script");s.src=src;
 s.onload=()=>{_loaded14.add(src);res()};
 s.onerror=()=>rej(new Error(src));document.head.appendChild(s);});
 window.__scriptPromises[src]=p;return p}
function ensureLazy14(view){
 const need=lazyFor(view).filter(x=>!_loaded14.has(x));
 if(!need.length)return Promise.resolve(true);
 const m=$("#main");if(m)m.innerHTML=`<p class="feedback gentle" aria-live="polite">⏳ ${t("loadingData")}</p>`;
 return Promise.all(need.map(loadScript14)).then(()=>true).catch(()=>false);
}
const D14=()=>({notes:window.NOTES14||{},typed:window.TYPED14||{},
 quests:window.QUESTS14||[],guides:window.GUIDES14||{},read:window.READ14||{}});
/* ---------- feedback copy (item 8) ---------- */
async function copyText14(text,fbEl){
 try{await navigator.clipboard.writeText(text);
  if(fbEl)fbEl.textContent="✅ "+t("done");}
 catch(e){const ta=document.createElement("textarea");ta.value=text;
  document.body.appendChild(ta);ta.select();
  try{document.execCommand("copy");if(fbEl)fbEl.textContent="✅ "+t("done")}
  catch(_){if(fbEl)fbEl.textContent=text}
  ta.remove();}
}
function feedbackBtnHTML(subName,item){
 return `<button class="secondary fbBtn14" data-sub="${esc(subName)}" data-item="${esc(item)}">📝 ${t("feedbackBtn")}</button>`;
}
function bindFeedback14(m){
 m.querySelectorAll(".fbBtn14").forEach(b=>b.onclick=()=>{
  const txt=feedbackText({subject:b.dataset.sub,grade,item:b.dataset.item});
  showModal(t("feedbackBtn"),
   `<p>${t("feedbackNote")}</p><pre style="white-space:pre-wrap">${esc(txt)}</pre><p id="fbCopyFb" aria-live="polite"></p>`,
   [[t("feedbackCopy"),()=>copyText14(txt,$("#fbCopyFb"))],[t("back"),closeModal]]);});
}
/* ---------- typed worksheet (item 1) ---------- */
function qHTML14(q,i){
 let inner="";
 if(q.type==="order"){
  inner=`<p>${t("orderHint")}</p><div class="row" role="group" aria-label="${t("qtypeOrder")}">${
   q.items.map(x=>`<button class="secondary ordBtn" data-q="${i}" data-v="${esc(x)}">${esc(x)}</button>`).join("")}</div>
   <p class="ordOut" id="ordOut${i}" aria-live="polite"></p>
   <button class="secondary ordReset" data-q="${i}">${t("orderReset")}</button>
   <input type="hidden" class="fillIn" data-q="${i}" value="">`;
 }else if(q.type==="pic"){
  inner=`<div class="picQ">${q.svg}</div>`+q.options.map(o=>
   `<button class="opt" data-q="${i}" data-v="${esc(o)}" aria-pressed="false">${esc(o)}</button>`).join("");
 }else if(q.type==="short"){
  inner=`<p>${t("shortHint")}</p><input class="fillIn shortIn" data-q="${i}" aria-label="${t("qtypeShort")} ${i+1}" autocomplete="off">`;
 }else if(q.options){
  inner=q.options.map(o=>`<button class="opt" data-q="${i}" data-v="${esc(o)}" aria-pressed="false">${esc(o)}</button>`).join("");
 }else{
  inner=`<input class="fillIn" data-q="${i}" aria-label="answer ${i+1}" autocomplete="off">`;
 }
 const typeLabel={mc:t("mc"),fill:t("fill"),match:t("match"),order:t("qtypeOrder"),
  pic:t("qtypePic"),short:t("qtypeShort")}[q.type]||q.type;
 return `<div class="q"><p><span class="tag">${esc(typeLabel)}</span> <b>${i+1}.</b> ${esc(q.q)}</p>${inner}
  <div class="row"><button class="secondary hint14" data-q="${i}">💡 ${t("hint")} (<span>0</span>/3)</button></div>
  <div class="fb" id="fb${i}" aria-live="polite"></div></div>`;
}
function bindWorksheet14(s){
 const typeSel=$("#wsType");if(!typeSel)return;
 [["order",t("qtypeOrder")],["pic",t("qtypePic")],["short",t("qtypeShort")],["mixed",t("qtypeMixed")]]
  .forEach(([v,l])=>{if(!typeSel.querySelector(`option[value="${v}"]`)){
   const o=document.createElement("option");o.value=v;o.textContent=l;typeSel.appendChild(o)}});
 const gen=()=>{
  currentWS=genTyped({subject:curSub,grade,diff:+$("#wsDiff").value,
   count:+$("#wsCount").value,type:typeSel.value,seed:$("#wsSeed").value,
   bank:BANK,typed:D14().typed,genBase:genWorksheet});
  $("#wsArea").innerHTML=currentWS.map(qHTML14).join("")
   +`<button id="wsSubmit">${t("submit")}</button> <button class="secondary" id="wsRest">🌿 ${t("rest")}</button>`;
  $$(".opt").forEach(b=>b.onclick=()=>{
   $$(`.opt[data-q="${b.dataset.q}"]`).forEach(x=>x.setAttribute("aria-pressed","false"));
   b.setAttribute("aria-pressed","true")});
  const picked={};
  $$(".ordBtn").forEach(b=>b.onclick=()=>{
   const i=b.dataset.q;picked[i]=picked[i]||[];
   if(picked[i].includes(b.dataset.v))return;
   picked[i].push(b.dataset.v);b.disabled=true;b.setAttribute("aria-pressed","true");
   $("#ordOut"+i).textContent=picked[i].join(" → ");
   const hid=$(`.fillIn[data-q="${i}"]`);if(hid)hid.value=picked[i].join(" → ");});
  $$(".ordReset").forEach(b=>b.onclick=()=>{
   const i=b.dataset.q;picked[i]=[];
   $$(`.ordBtn[data-q="${i}"]`).forEach(x=>{x.disabled=false;x.removeAttribute("aria-pressed")});
   $("#ordOut"+i).textContent="";
   const hid=$(`.fillIn[data-q="${i}"]`);if(hid)hid.value="";});
  $$(".hint14").forEach(b=>b.onclick=()=>{
   const q=currentWS[+b.dataset.q];const span=b.querySelector("span");
   const lv=Math.min(3,(+span.textContent||0)+1);span.textContent=lv;
   const hints=[lang==="en"?"Read the question slowly and circle the key words.":"慢慢看題目，圈出關鍵字。",
    q.explain||"",lang==="en"?"Almost there — check the note for this topic once more.":"就快得：再看一次呢個課題嘅筆記。"];
   $("#fb"+b.dataset.q).innerHTML=`<div class="feedback gentle">💡 ${esc(hints[lv-1])}</div>`;});
  $("#wsRest").onclick=()=>alert("🌿 "+t("rest"));
  $("#wsSubmit").onclick=()=>{
   let ok=0;
   currentWS.forEach((q,i)=>{
    const sel=$(`.opt[data-q="${i}"][aria-pressed="true"]`);
    const fill=$(`.fillIn[data-q="${i}"]`);
    const val=sel?sel.dataset.v:fill?fill.value.trim():"";
    const good=q.type==="short"?checkShort(val,q.keywords).ok:val===q.answer;
    if(good)ok++;
    else addReview({front:s.name[lang]+"："+q.q,back:q.answer+"。"+q.explain,src:"worksheet"});
    $("#fb"+i).innerHTML=`<div class="feedback ${good?"":"gentle"}">${good?"⭐ "+t("correct"):t("tryagain")} ${esc(q.explain)}（${t("answers")}：${esc(q.answer)}）</div>`;});
   addStar(ok);logRecent(s.name[lang]+" "+t("worksheet"));};
 };
 $("#wsGen").onclick=gen;
 if(["order","pic","short","mixed"].includes(typeSel.value))gen();
 /* print: include type + picture description text (SVG not printed as image) */
 const printWS=withAns=>{
  if(!currentWS.length)gen();
  $("#printArea").innerHTML=`<h1>${esc(s.name[lang])} ${t("worksheet")} P${grade}</h1><p>${t("seed")}：${esc($("#wsSeed").value)}</p>`
   +currentWS.map((q,i)=>`<p>${i+1}. ${esc(q.q)}${q.type==="order"?"<br>"+q.items.map(esc).join("　/　")+"<br>次序：________":q.options?"<br>"+q.options.map((o,j)=>"ABCD"[j]+". "+esc(o)).join("　"):"<br>________________"}</p>`).join("")
   +(withAns?`<div class="pagebreak"></div><h1>${t("answers")}</h1>`
     +currentWS.map((q,i)=>`<p>${i+1}. ${esc(q.answer)} — ${esc(q.explain)}</p>`).join(""):"");
  window.print();};
 $("#wsPrint").onclick=()=>printWS(false);
 $("#wsPrintAns").onclick=()=>printWS(true);
}
/* ---------- grade notes + scope + feedback (items 2,8) ---------- */
function injectGradeNotes14(m,s){
 if(document.getElementById("gradeNotes14"))return;
 const list=notesForGrade(D14().notes,curSub,grade);
 if(!list.length)return;
 const sec=document.createElement("section");sec.id="gradeNotes14";
 sec.innerHTML=`<h3>📒 ${t("gradeNotes")} P${grade}（${list.length}）</h3>`+list.map(n=>{
  const[gr,title,points,example,mistake,memory,selfQ,selfA,scope,hansSum,enSum]=n;
  const sum=lang==="hans"?hansSum:lang==="en"?enSum:"";
  return `<article class="note" style="--c:${s.color}">
   <span class="tag" style="--c:${s.color};--soft:${s.soft}">P${gr}</span>
   <span class="tag">${t("scopeTag")}：${esc(scope)}</span>
   <h3>${esc(title)}</h3><p>${esc(points)}</p>
   <p class="exBox"><b>${t("example")}：</b>${esc(example)}</p>
   <p class="mistakeBox"><b>${t("mistake")}：</b>${esc(mistake)}</p>
   <p class="memoryBox"><b>${t("memory")}：</b>${esc(memory)}</p>
   <p class="selfBox"><b>${t("selftest")}：</b>${esc(selfQ)} <button class="secondary showAns14">${t("showAns")}</button> <span hidden>${esc(selfA)}</span></p>
   ${sum?`<p class="feedback gentle">📝 ${t("summaryNote")}：${esc(sum)}</p>`:""}
   <div class="row"><button class="secondary flash14" data-title="${esc(title)}" data-q="${esc(selfQ)}" data-a="${esc(selfA+"。"+points)}">🃏 ${t("makeFlash")}</button>
   <button class="secondary read14" data-text="${esc(title+"。"+points)}">🔊 ${t("listen")}</button>
   ${feedbackBtnHTML(s.name[lang],title)}</div></article>`}).join("");
 const first=m.querySelector("article.note");
 if(first&&first.parentNode)first.parentNode.insertBefore(sec,first);else m.appendChild(sec);
 sec.querySelectorAll(".showAns14").forEach(b=>b.onclick=()=>{b.nextElementSibling.hidden=false;addStar(1)});
 sec.querySelectorAll(".flash14").forEach(b=>b.onclick=()=>{
  addReview({front:s.name[lang]+"："+b.dataset.title+" — "+b.dataset.q,back:b.dataset.a,src:"note"});
  b.textContent="🃏 "+t("done")});
 sec.querySelectorAll(".read14").forEach(b=>b.onclick=()=>
  speakQueue([b.dataset.text],curSub==="eng"?"en":curSub==="pth"?"zh-CN":"zh-HK"));
 bindFeedback14(sec);
}
/* ---------- read-along (item 3) ---------- */
let _rec14=null,_recChunks14=[],_recUrl14=null,_recStream14=null;
function readalongHTML(){
 const read=D14().read;const prefs=store.get("readPrefs",{anno:true});
 const blocks=Object.entries(read).map(([key,g])=>`
  <section class="q"><h3>🎧 ${esc(g.label)}</h3>
  ${g.sentences.map(([text,anno],i)=>`<div class="q readRow">
   <p class="readText" lang="${g.voice}"><b>${esc(text)}</b></p>
   ${prefs.anno?`<p class="readAnno">${esc(anno)}</p>`:""}
   <div class="row"><button class="secondary listen14" data-voice="${g.voice}" data-text="${esc(text)}">🔊 ${t("listenSentence")}</button>
   <button class="secondary rec14" data-key="${key}" data-i="${i}">🎙️ ${t("recordStart")}</button></div>
   <div class="recOut" id="recOut-${key}-${i}" aria-live="polite"></div></div>`).join("")}
  </section>`).join("");
 return `<h2>🎧 ${t("readalong")}</h2><p>${t("readalongNote")}</p>
 <label class="field"><input type="checkbox" id="annoToggle" ${prefs.anno?"checked":""}>
 ${t("showJyutping")} / ${t("showPinyin")} / ${t("showMeaning")}</label>${blocks}`;
}
function bindReadalong14(m){
 const tg=$("#annoToggle");
 if(tg)tg.onchange=()=>{store.set("readPrefs",{anno:tg.checked});render()};
 $$(".listen14").forEach(b=>b.onclick=()=>speakQueue([b.dataset.text],b.dataset.voice));
 $$(".rec14").forEach(b=>b.onclick=async()=>{
  const out=$("#recOut-"+b.dataset.key+"-"+b.dataset.i);
  if(_rec14&&_rec14.state==="recording"){_rec14.stop();return}
  if(!navigator.mediaDevices||!window.MediaRecorder){
   out.innerHTML=`<p class="feedback gentle">${t("micDenied")}</p>`;return}
  try{
   _recStream14=await navigator.mediaDevices.getUserMedia({audio:true});
  }catch(e){out.innerHTML=`<p class="feedback gentle">${t("micDenied")}</p>`;return}
  _recChunks14=[];_rec14=new MediaRecorder(_recStream14);
  _rec14.ondataavailable=e=>{if(e.data.size)_recChunks14.push(e.data)};
  _rec14.onstop=()=>{
   _recStream14.getTracks().forEach(tr=>tr.stop());
   if(_recUrl14)URL.revokeObjectURL(_recUrl14);
   _recUrl14=URL.createObjectURL(new Blob(_recChunks14,{type:_rec14.mimeType||"audio/webm"}));
   b.textContent="🎙️ "+t("recordStart");
   out.innerHTML=`<audio controls src="${_recUrl14}" aria-label="${t("recordPlay")}"></audio>
    <div class="row"><button class="secondary" id="recDel14">🗑️ ${t("recordDelete")}</button></div>
    <p>${t("readalongNote")}</p>`;
   const del=$("#recDel14");if(del)del.onclick=()=>{
    URL.revokeObjectURL(_recUrl14);_recUrl14=null;_recChunks14=[];out.innerHTML=""};};
  _rec14.start();b.textContent="⏹️ "+t("recordStop");
  out.innerHTML=`<p aria-live="polite">🎙️ …</p>`;});
}
/* ---------- quests (item 4) ---------- */
function questsHTML(){
 const doneMap=store.get("questDone",{});
 return `<h2>🧭 ${t("quests")}</h2><p>唔限時、唔排名，慢慢完成任務，徽章只升不跌。</p>`
 +D14().quests.map(q=>{
  const p=questProgress(q,doneMap);
  return `<article class="note"><h3>${q.icon} ${esc(q.title)} ${p.complete?`🏅 ${t("questBadge")}`:""}</h3>
  <p>${esc(q.desc)}</p><p>${p.done}/${p.total}</p>
  ${q.tasks.map(([subId,label,tab],i)=>{const s=sub(subId);const done=!!doneMap[q.id+"_"+i];
   return `<div class="q"><p><span class="tag" style="--c:${s.color};--soft:${s.soft}">${s.icon} ${esc(s.name[lang])}</span> ${esc(label)}</p>
   <div class="row"><button class="secondary questGo" data-sub="${subId}" data-tab="${tab}">▶️ ${esc(s.name[lang])}</button>
   <button class="${done?"":"secondary"} questDoneBtn" data-q="${q.id}" data-i="${i}" aria-pressed="${done}">${done?"✅":"⬜"} ${t("questDone")}</button></div></div>`}).join("")}
  ${p.complete?`<p class="feedback">🏅 ${t("questComplete")}</p>`:""}</article>`}).join("");
}
function bindQuests14(m){
 $$(".questGo").forEach(b=>b.onclick=()=>{
  curSub=b.dataset.sub;curTab=b.dataset.tab;view="subject";render()});
 $$(".questDoneBtn").forEach(b=>b.onclick=()=>{
  const doneMap=store.get("questDone",{});
  const key=b.dataset.q+"_"+b.dataset.i;
  const wasComplete=D14().quests.some(q=>q.id===b.dataset.q&&questProgress(q,doneMap).complete);
  doneMap[key]=!doneMap[key];store.set("questDone",doneMap);
  const nowComplete=D14().quests.some(q=>q.id===b.dataset.q&&questProgress(q,doneMap).complete);
  if(nowComplete&&!wasComplete)addStar(3);
  render();});
}
/* ---------- mistake book (item 5) ---------- */
function mistakeItems14(){
 const box=store.get("reviewBox",[]).filter(c=>c.src==="worksheet");
 const meta=store.get("mistakeMeta",{});
 return box.map(c=>({card:c,meta:meta[c.front]||null}))
  .filter(x=>!(x.meta&&x.meta.graduated));
}
function mistakesHTML(){
 const items=mistakeItems14();
 const st=store.get("wsStats",{});
 const trend=SUBJECTS.map(s=>{const ss=st[s.id];
  if(!ss||!ss.attempts)return"";
  const errs=Object.entries(ss.errors||{}).sort((a,b)=>b[1]-a[1]).slice(0,2)
   .map(([id,n])=>{const et=ERROR_TYPES.find(x=>x[0]===id);return (et?et[1]:id)+" ×"+n}).join("、");
  return errs?`<li>${s.icon} ${esc(s.name[lang])}：${esc(errs)}</li>`:""}).join("");
 return `<h2>📕 ${t("mistakes")}</h2>
 <p>答錯唔扣星。隔日重做同類練習，連續答啱兩次就掌握畢業。</p>
 ${trend?`<div class="q"><h3>${t("errorTypes")}</h3><ul>${trend}</ul></div>`:""}
 ${items.length?items.map(({card,meta},i)=>`<article class="note">
  <p><b>${esc(card.front)}</b></p>
  <p>${mistakeDue(meta)?`⏰ ${t("mistakeDue")}`:"🌿 之後再溫"}・連續答啱 ${meta?meta.streak||0:0}/2</p>
  <div class="row"><button class="secondary mistakeGo" data-i="${i}">📝 ${t("mistakePractice")}</button>
  <button class="secondary mistakeAns" data-i="${i}">${t("showAns")}</button></div>
  <p hidden id="mistakeBack${i}">${esc(card.back)}</p>
  <div id="mistakeArea${i}"></div></article>`).join("")
 :`<p class="feedback gentle">${t("mistakeEmpty")}</p>`}`;
}
function bindMistakes14(m){
 const items=mistakeItems14();
 $$(".mistakeAns").forEach(b=>b.onclick=()=>{
  const el=$("#mistakeBack"+b.dataset.i);if(el)el.hidden=false});
 $$(".mistakeGo").forEach(b=>b.onclick=()=>{
  const {card}=items[+b.dataset.i];
  const subName=String(card.front).split("：")[0];
  const s=SUBJECTS.find(x=>x.name[lang]===subName||x.name.hant===subName)||SUBJECTS[2];
  const qs=genTyped({subject:s.id,grade,diff:2,count:1,type:"mixed",
   seed:"mistake-"+card.front+"-"+Date.now().toString(36),
   bank:BANK,typed:D14().typed,genBase:genWorksheet});
  const area=$("#mistakeArea"+b.dataset.i);
  if(!qs.length){area.innerHTML=`<p>${t("mistakeEmpty")}</p>`;return}
  const q=qs[0];
  area.innerHTML=qHTML14(q,0)+`<button class="mistakeCheck">${t("submit")}</button>`;
  area.querySelectorAll(".opt").forEach(o=>o.onclick=()=>{
   area.querySelectorAll(".opt").forEach(x=>x.setAttribute("aria-pressed","false"));
   o.setAttribute("aria-pressed","true")});
  const picked=[];
  area.querySelectorAll(".ordBtn").forEach(o=>o.onclick=()=>{
   if(picked.includes(o.dataset.v))return;picked.push(o.dataset.v);o.disabled=true;
   area.querySelector(".ordOut").textContent=picked.join(" → ");
   const hid=area.querySelector(".fillIn");if(hid)hid.value=picked.join(" → ")});
  area.querySelector(".mistakeCheck").onclick=()=>{
   const sel=area.querySelector('.opt[aria-pressed="true"]');
   const fill=area.querySelector(".fillIn");
   const val=sel?sel.dataset.v:fill?fill.value.trim():"";
   const good=q.type==="short"?checkShort(val,q.keywords).ok:val===q.answer;
   const meta=store.get("mistakeMeta",{});
   meta[card.front]=mistakeNext(meta[card.front],good);
   store.set("mistakeMeta",meta);
   if(meta[card.front].graduated){
    let box=store.get("reviewBox",[]);
    box=box.filter(c=>c.front!==card.front);store.set("reviewBox",box);
    addStar(2);
    area.innerHTML=`<p class="feedback">🎓 ${t("mistakeGraduate")}！⭐</p>`;
    setTimeout(()=>render(),1200);
   }else{
    area.querySelector(".fb").innerHTML=
     `<div class="feedback ${good?"":"gentle"}">${good?"⭐ "+t("correct"):t("tryagain")} ${esc(q.explain)}（${t("answers")}：${esc(q.answer)}）</div>`;
    if(good)addStar(1);
   }};});
}
/* ---------- classroom projection (item 6) ---------- */
let _proj14={qs:[],i:0,show:false};
function projectHTML(){
 return `<h2>📽️ ${t("project")}</h2><p>${t("projectNote")}</p>
 <div class="q"><div class="row">
 <label>${lang==="en"?"Subject":"科目"}<select id="pjSub">${SUBJECTS.map(s=>`<option value="${s.id}" ${s.id===(curSub||"math")?"selected":""}>${s.icon} ${esc(s.name[lang])}</option>`).join("")}</select></label>
 <label>${t("grade")}<select id="pjGrade">${[1,2,3,4,5,6].map(g=>`<option ${g===grade?"selected":""}>${g}</option>`).join("")}</select></label>
 <label>${t("qtype")}<select id="pjType">
  <option value="mixed">${t("qtypeMixed")}</option><option value="mc">${t("mc")}</option>
  <option value="order">${t("qtypeOrder")}</option><option value="pic">${t("qtypePic")}</option>
  <option value="short">${t("qtypeShort")}</option></select></label>
 <label>${t("count")}<select id="pjCount"><option>5</option><option selected>10</option></select></label>
 </div>
 <label class="field">${t("yourCode")}（${t("classCode")}）<input id="pjCode" autocomplete="off" placeholder="AQ-math-3210-x-XXXXXX-XX"></label>
 <div class="row"><button id="pjStart">▶️ ${t("project")}</button></div></div>
 <div id="pjArea" aria-live="polite"></div>`;
}
function drawProject14(){
 const area=$("#pjArea");if(!area)return;
 const q=_proj14.qs[_proj14.i];
 if(!q){area.innerHTML=`<p class="feedback">🎉 ${t("done")}</p>`;return}
 area.innerHTML=`<article class="note projectCard">
  <p>${_proj14.i+1} / ${_proj14.qs.length}</p>
  <p class="projectQ">${esc(q.q)}</p>
  ${q.type==="pic"?`<div class="picQ">${q.svg}</div>`:""}
  ${q.options?`<ol class="projectOpts">${q.options.map(o=>`<li>${esc(o)}</li>`).join("")}</ol>`:""}
  ${q.type==="order"?`<p class="projectOpts">${q.items.map(esc).join("　/　")}</p>`:""}
  ${_proj14.show?`<p class="feedback projectAns">${t("answers")}：${esc(q.answer)}<br>${esc(q.explain)}</p>`:""}
  <div class="row">
   <button class="secondary" id="pjPrev" ${_proj14.i===0?"disabled":""}>← ${t("prevQ")}</button>
   <button id="pjReveal">${t("revealAns")}</button>
   <button class="secondary" id="pjNext">${t("nextQ")} →</button>
  </div></article>`;
 $("#pjReveal").onclick=()=>{_proj14.show=true;drawProject14()};
 $("#pjNext").onclick=()=>{_proj14.i=Math.min(_proj14.qs.length,_proj14.i+1);_proj14.show=false;drawProject14()};
 $("#pjPrev").onclick=()=>{_proj14.i=Math.max(0,_proj14.i-1);_proj14.show=false;drawProject14()};
}
function bindProject14(m){
 $("#pjStart").onclick=()=>{
  const code=$("#pjCode").value.trim();
  let opts={subject:$("#pjSub").value,grade:+$("#pjGrade").value,diff:2,
   count:+$("#pjCount").value,type:$("#pjType").value,
   seed:"project-"+Date.now().toString(36)};
  if(code){const d=decodeClassCode(code);
   if(!d){$("#pjArea").innerHTML=`<p class="feedback gentle">⚠️ ${t("codeInvalid")}</p>`;return}
   opts={subject:d.subject,grade:d.grade,diff:d.diff,count:d.count,type:d.type,seed:d.code};}
  _proj14={qs:genTyped({...opts,bank:BANK,typed:D14().typed,genBase:genWorksheet}),i:0,show:false};
  drawProject14();};
 m.addEventListener("keydown",e=>{
  if(view!=="project"||!_proj14.qs.length)return;
  if(e.key==="ArrowRight"){$("#pjNext")&&$("#pjNext").click()}
  if(e.key==="ArrowLeft"){$("#pjPrev")&&$("#pjPrev").click()}
  if(e.key===" "&&document.activeElement===document.body){e.preventDefault();$("#pjReveal")&&$("#pjReveal").click()}});
}
/* ---------- parent guides (item 7) + subject print pack (item 9) ---------- */
function guidesHTML(){
 const guides=D14().guides;
 return `<section id="guides14"><h2>👨‍👩‍👧 ${t("parentGuides")}</h2>
 ${SUBJECTS.map(s=>{const g=guides[s.id];if(!g)return"";
  return `<article class="note" style="--c:${s.color}">
   <h3>${s.icon} ${esc(s.name[lang])}：${esc(g[0])}</h3>
   <ul>${g[1].map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
   <p class="feedback gentle">💛 ${esc(g[2])}</p></article>`}).join("")}</section>`;
}
function subjectPack14(s){
 const band=bandOf(grade);
 const bandNotes=NOTES[s.id].filter(n=>n[0]===band);
 const gradeNotes=notesForGrade(D14().notes,s.id,grade);
 const ws=genTyped({subject:s.id,grade,diff:2,count:10,type:"mixed",
  seed:"pack-"+s.id+"-"+new Date().toISOString().slice(0,10),
  bank:BANK,typed:D14().typed,genBase:genWorksheet});
 $("#printArea").innerHTML=`<h1>🖨️ ${esc(s.name[lang])} ${t("subjectPack")} P${grade}</h1>
 <p>${t("printPackNote")}</p>`
 +bandNotes.map(n=>`<h2>${esc(n[1])}（${n[0]}）</h2><p>${esc(n[2])}</p><p><b>${t("memory")}：</b>${esc(n[5])}</p>`).join("")
 +gradeNotes.map(n=>`<h2>${esc(n[1])}（P${n[0]}・${esc(n[8])}）</h2><p>${esc(n[2])}</p><p><b>${t("memory")}：</b>${esc(n[5])}</p>`).join("")
 +`<div class="pagebreak"></div><h1>📝 ${t("worksheet")}</h1>`
 +ws.map((q,i)=>`<p>${i+1}. ${esc(q.q)}${q.options?"<br>"+q.options.map((o,j)=>"ABCD"[j]+". "+esc(o)).join("　"):q.type==="order"?"<br>"+q.items.map(esc).join("　/　")+"<br>次序：________":"<br>________________"}</p>`).join("")
 +`<div class="pagebreak"></div><h1>${t("answers")}</h1>`
 +ws.map((q,i)=>`<p>${i+1}. ${esc(q.answer)} — ${esc(q.explain)}</p>`).join("");
 window.print();
}
/* ---------- search override incl. grade notes/quests/guides ---------- */
renderSearch=function(m){
 m.innerHTML=`<h2>🔍 ${t("search")}</h2><p>${t("searchScope")}</p>
 <label class="field"><input id="searchIn" type="search" placeholder="${t("searchPh")}" style="width:100%"></label><div id="searchOut"></div>`;
 const notesAug={};SUBJECTS.forEach(s=>{
  notesAug[s.id]=NOTES[s.id].map((n,i)=>{
   const sum=(typeof NOTE_SUM!=="undefined"&&NOTE_SUM[s.id]&&NOTE_SUM[s.id][i])||["",""];
   return[n[0],n[1],n[2]+" "+sum[0]+" "+sum[1],n[3]]})
  .concat((D14().notes[s.id]||[]).map(n=>["P"+n[0],n[1],n[2]+" "+n[9]+" "+n[10]+" "+n[8],n[3]]))});
 $("#searchIn").oninput=e=>{
  const q=e.target.value;
  const hits=searchAll(q,{subjects:SUBJECTS,notes:notesAug,res:RES,games:GAMES,
   dictBank:DICT_BANK,diagrams:DIAGRAMS,transition:TRANSITION,rubrics:RUBRICS});
  const needle=q.trim().toLowerCase();
  if(needle){
   D14().quests.forEach(quest=>{
    if(quest.title.toLowerCase().includes(needle)||quest.desc.toLowerCase().includes(needle))
     hits.unshift({kind:"quest",title:quest.icon+" "+quest.title,detail:quest.desc})});
   SUBJECTS.forEach(s=>{const g=D14().guides[s.id];
    if(g&&(g[0].includes(q)||g[1].some(x=>x.includes(q))))
     hits.push({kind:"guide",sub:s.id,title:t("parentGuides")+"："+s.name[lang],detail:g[0]})});
  }
  if(!needle){$("#searchOut").innerHTML="";return}
  const icon={subject:"📚",note:"📒",resource:"🌐",diagram:"🖼️",game:"🎮",dict:"✍️",
   transition:"🌱",rubric:"📋",quest:"🧭",guide:"👨‍👩‍👧"};
  $("#searchOut").innerHTML=hits.map((h,i)=>`<div class="q">
   <button class="secondary searchGo" data-i="${i}">${icon[h.kind]||"🔍"} ${esc(h.title)}</button>
   <p>${esc(String(h.detail||"").slice(0,120))}</p></div>`).join("")
   ||`<p>${t("noResult")}</p>`;
  $$(".searchGo").forEach(b=>b.onclick=()=>{
   const h=hits[+b.dataset.i];
   if(h.kind==="resource"&&h.url){window.open(h.url,"_blank","noopener");return}
   if(h.kind==="dict"){view="dict";render();return}
   if(h.kind==="transition"){view="transition";render();return}
   if(h.kind==="rubric"){view="ai";render();return}
   if(h.kind==="game"){view="games";render();return}
   if(h.kind==="quest"){view="quests";render();return}
   if(h.kind==="guide"){view="parent";render();return}
   curSub=h.sub;curTab="notes";view="subject";render()})};
};
/* ---------- routing wrapper ---------- */
const _render14=render;
let _lazyPending14=false;
render=function(){
 const need=lazyFor(view).filter(x=>!_loaded14.has(x));
 if(need.length&&!_lazyPending14){
  _lazyPending14=true;
  ensureLazy14(view).then(()=>{_lazyPending14=false;render()});
  return;
 }
 const m=$("#main");
 const own={readalong:[readalongHTML,bindReadalong14],
  quests:[questsHTML,bindQuests14],
  mistakes:[mistakesHTML,bindMistakes14],
  project:[projectHTML,bindProject14]};
 if(own[view]){
  renderHead();m.innerHTML=own[view][0]();own[view][1](m);
  injectSEN();m.focus({preventScroll:true});window.scrollTo(0,0);
  addNav14();return;
 }
 _render14();addNav14();
 /* home entry cards */
 if(view==="home"&&!document.getElementById("v14Home")){
  const sec=document.createElement("section");sec.id="v14Home";
  sec.innerHTML=`<h2>✨ v1.4</h2><div class="grid">
   ${[["readalong","🎧",t("readalong")],["quests","🧭",t("quests")],
      ["mistakes","📕",t("mistakes")],["project","📽️",t("project")]]
    .map(([v,i,l])=>`<button class="card v14Go" data-v="${v}"><h3>${i} ${l}</h3></button>`).join("")}
   </div>`;
  m.appendChild(sec);
  $$(".v14Go").forEach(b=>b.onclick=()=>{view=b.dataset.v;render()});
 }
 if(view==="subject"&&curSub){
  const s=sub(curSub);
  if(curTab==="notes")injectGradeNotes14(m,s);
  if(curTab==="worksheet")bindWorksheet14(s);
  if(!document.getElementById("subjectPack14")){
   const row=document.createElement("div");row.className="row";row.id="subjectPack14";
   row.innerHTML=`<button class="secondary" id="packBtn14">🖨️ ${t("subjectPack")}</button>
    ${feedbackBtnHTML(s.name[lang],"")}`;
   m.appendChild(row);
   $("#packBtn14").onclick=()=>subjectPack14(s);
   bindFeedback14(row);
  }
 }
 if(view==="parent"&&!document.getElementById("guides14")){
  const sec=document.createElement("div");sec.innerHTML=guidesHTML();
  m.appendChild(sec.firstElementChild);
 }
 if(view==="settings"&&!document.getElementById("wcag14")){
  const sec=document.createElement("section");sec.id="wcag14";sec.className="q";
  sec.innerHTML=`<h3>♿ ${t("wcagTitle")}</h3>
   <ul>${WCAG14.map(([id,name,how,st])=>`<li><b>${id} ${esc(name)}</b>：${esc(how)}（${st==="pass"?"✅":"⏳ 未真機驗"}）</li>`).join("")}</ul>
   <div class="row">${feedbackBtnHTML("","")}</div><p>${t("feedbackNote")}</p>`;
  m.appendChild(sec);bindFeedback14(sec);
 }
 if(view==="classcode"){
  const sel=$("#ccType");
  if(sel)[["order",t("qtypeOrder")],["pic",t("qtypePic")],["short",t("qtypeShort")],["mixed",t("qtypeMixed")]]
   .forEach(([v,l])=>{if(!sel.querySelector(`option[value="${v}"]`)){
    const o=document.createElement("option");o.value=v;o.textContent=l;sel.appendChild(o)}});
  if(!document.getElementById("goProject14")){
   const row=document.createElement("div");row.className="row";row.id="goProject14";
   row.innerHTML=`<button class="secondary" id="pjGo14">📽️ ${t("project")}</button>`;
   m.appendChild(row);
   $("#pjGo14").onclick=()=>{view="project";render()};
  }
 }
};
function addNav14(){
 const nav=$("#mainNav");if(!nav)return;
 [["readalong","🎧 "+t("readalong")],["quests","🧭 "+t("quests")],
  ["mistakes","📕 "+t("mistakes")],["project","📽️ "+t("project")]].forEach(([v,l])=>{
  if(!nav.querySelector(`[data-view="${v}"]`)){
   const b=document.createElement("button");b.dataset.view=v;b.textContent=l;
   if(view===v)b.setAttribute("aria-current","page");
   b.onclick=()=>{view=v;render()};nav.appendChild(b)}});
}
/* WCAG fixes: labels for header selects, modal Esc + focus return */
function wcagFix14(){
 const ms=$("#modeSel"),ls=$("#langSel");
 if(ms&&!ms.getAttribute("aria-label"))ms.setAttribute("aria-label",t("mode"));
 if(ls&&!ls.getAttribute("aria-label"))ls.setAttribute("aria-label",t("lang"));
}
document.addEventListener("keydown",e=>{
 const modal=$("#modal");
 if(e.key==="Escape"&&modal&&!modal.hidden){closeModal();
  const main=$("#main");if(main)main.focus({preventScroll:true})}
});
wcagFix14();
/* deep-link: ?view=readalong|quests|mistakes|project|subject&sub=math&tab=worksheet */
const _p14=new URLSearchParams(location.search);
if(["readalong","quests","mistakes","project","parent","search","classcode","mastery","transition","games","dict","plan","settings"].includes(_p14.get("view")))view=_p14.get("view");
if(_p14.get("view")==="subject"&&sub(_p14.get("sub")||"")){view="subject";curSub=_p14.get("sub");
 if(["notes","checklist","worksheet","resources","game"].includes(_p14.get("tab")))curTab=_p14.get("tab");}
render();
})();

/* v1.2.0 UI: profiles, mastery, dict bank, class code+QR, diagrams,
   transition, search, rubrics, print pack, real-device fixes. Device-only. */
(function(){
"use strict";
/* ---------- 5. Profiles: namespace progress keys, migrate old single profile ---------- */
const profState=migrateProfiles(store.get("profiles",null));
if(profState.migrated)store.set("profiles",profState);
let profiles=profState.profiles,curProfile=profState.cur;
if(!profiles.some(p=>p.id===curProfile))curProfile=profiles[0].id;
const _get=store.get.bind(store),_set=store.set.bind(store);
store.get=(k,d)=>_get(PROFILE_KEYS.includes(k)?profileKey(curProfile,k):k,d);
store.set=(k,v)=>_set(PROFILE_KEYS.includes(k)?profileKey(curProfile,k):k,v);
function saveProfiles(){_set("profiles",{profiles,cur:curProfile})}
if(curProfile!=="p1"){stars=store.get("stars",0);grade=store.get("grade",3)}
function profileBarHTML(){
 return `<div class="q" id="profileBox"><h3>👧 ${t("profiles")}</h3>
 <p>${t("curProfile")}：<b>${esc((profiles.find(p=>p.id===curProfile)||{}).name||"")}</b>（進度、星星、SEN 設定分開，只存裝置）</p>
 <div class="row">${profiles.map(p=>`<button class="${p.id===curProfile?"":"secondary"} profSwitch" data-id="${p.id}" aria-pressed="${p.id===curProfile}">${esc(p.name)}</button>`).join("")}
 <button class="secondary" id="profAdd">＋ ${t("addProfile")}</button></div>
 <div class="row"><button class="secondary" id="profRename">✏️ ${t("renameProfile")}</button>
 ${profiles.length>1?`<button class="secondary" id="profDelete">🗑️ ${t("deleteProfile")}</button>`:""}</div>
 <p id="profFb" aria-live="polite"></p></div>`;
}
function bindProfiles(){
 $$(".profSwitch").forEach(b=>b.onclick=()=>{if(b.dataset.id===curProfile)return;curProfile=b.dataset.id;saveProfiles();location.reload()});
 const add=$("#profAdd");if(add)add.onclick=()=>{const name=prompt(t("addProfile")+"：","小朋友 "+(profiles.length+1));if(!name)return;
  const id="p"+Date.now().toString(36);profiles.push({id,name:name.slice(0,20)});curProfile=id;saveProfiles();location.reload()};
 const ren=$("#profRename");if(ren)ren.onclick=()=>{const p=profiles.find(x=>x.id===curProfile);const name=prompt(t("renameProfile")+"：",p.name);if(!name)return;p.name=name.slice(0,20);saveProfiles();render()};
 const del=$("#profDelete");if(del)del.onclick=()=>{const p=profiles.find(x=>x.id===curProfile);
  showModal(t("deleteProfile"),`<p>確定刪除「${esc(p.name)}」嘅進度、星星同 SEN 設定？其他檔案唔受影響，刪咗唔可以還原。</p>`,
  [["確定刪除",()=>{PROFILE_KEYS.forEach(k=>localStorage.removeItem("pq_"+profileKey(curProfile,k)));
    profiles=profiles.filter(x=>x.id!==curProfile);curProfile=profiles[0].id;saveProfiles();location.reload()}],
   [t("back"),closeModal]])};
}
/* header profile switcher (compact, thumb-friendly) */
function injectProfileSelect(){
 const hc=document.querySelector(".headctl");if(!hc||document.getElementById("profSel"))return;
 const lab=document.createElement("label");lab.innerHTML=`<span>👧</span><select id="profSel" aria-label="${t("profiles")}">${profiles.map(p=>`<option value="${p.id}" ${p.id===curProfile?"selected":""}>${esc(p.name)}</option>`).join("")}</select>`;
 hc.appendChild(lab);
 lab.querySelector("select").onchange=e=>{curProfile=e.target.value;saveProfiles();location.reload()};
}

/* ---------- 1. Mastery map + worksheet error stats ---------- */
function wsStats(){return store.get("wsStats",{})}
document.addEventListener("click",e=>{
 if(e.target.id!=="wsSubmit"||typeof currentWS==="undefined"||!currentWS.length)return;
 const st=wsStats();const s=st[curSub]||{attempts:0,correct:0,errors:{}};
 currentWS.forEach((q,i)=>{const sel=document.querySelector(`.opt[data-q="${i}"][aria-pressed="true"]`);
  const fill=document.querySelector(`.fillIn[data-q="${i}"]`);
  const val=sel?sel.dataset.v:fill?fill.value.trim():"";s.attempts++;
  const good=q.type==="short"&&typeof checkShort!=="undefined"?checkShort(val,q.keywords).ok:val===q.answer;
  if(good)s.correct++;else{const et=classifyError(q);s.errors[et.id]=(s.errors[et.id]||0)+1}});
 st[curSub]=s;store.set("wsStats",st);
},true);
function masteryHTML(){
 const check=store.get("check",{}),games=store.get("gamesPlayed",{}),st=wsStats();
 const lvlLabel={notStarted:"⚪ "+t("notStarted"),practising:"🟡 "+t("practising"),steady:"🟢 "+t("steady")};
 return `<h2>🗺️ ${t("mastery")}</h2><p>睇下邊啲重點漸穩、邊啲練緊。唔排名、唔扣星，做咗就係進步。</p>`+
 SUBJECTS.map(s=>{const ss=st[s.id]||{attempts:0,correct:0,errors:{}};
  const rows=NOTES[s.id].map((n,i)=>{const lv=masteryLevel({checked:!!check[s.id+"_"+i],attempts:ss.attempts,correct:ss.correct,games:(games[s.id]||[]).length});
   return `<div class="row" style="justify-content:space-between"><span>${esc(n[1])}（${n[0]}）</span><span class="tag">${lvlLabel[lv]}</span></div>`}).join("");
  const errs=Object.entries(ss.errors||{}).sort((a,b)=>b[1]-a[1]).slice(0,3)
   .map(([id,n])=>{const et=ERROR_TYPES.find(x=>x[0]===id);return `${et?et[1]:"其他"} ×${n}`}).join("、");
  const weak=NOTES[s.id].find((n,i)=>masteryLevel({checked:!!check[s.id+"_"+i],attempts:ss.attempts,correct:ss.correct,games:(games[s.id]||[]).length})!=="steady");
  const game=GAMES.find(g=>g.sub===s.id);
  return `<article class="note" style="--c:${s.color}"><h3>${s.icon} ${esc(s.name[lang])}</h3>${rows}
   ${errs?`<p><b>${t("errorTypes")}：</b>${esc(errs)}</p>`:""}
   <p><b>${t("nextSuggest")}：</b>${weak?`睇一小段「${esc(weak[1])}」筆記，再玩「${esc(game.name)}」，攰就休息。`:"呢科漸穩，可以挑戰進階工作紙，或者玩遊戲輕鬆下。"}</p>
   <button class="secondary goMasterySub" data-sub="${s.id}">📒 ${esc(s.name[lang])}</button></article>`}).join("");
}

/* ---------- 3. Class code + local QR ---------- */
function qrSVG(text){
 try{const qr=qrcode(0,"M");qr.addData(text);qr.make();const n=qr.getModuleCount(),cell=8,margin=16,size=n*cell+margin*2;
  let rects="";for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(qr.isDark(r,c))rects+=`<rect x="${margin+c*cell}" y="${margin+r*cell}" width="${cell}" height="${cell}"/>`;
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="QR ${esc(text)}" style="width:min(260px,80vw);height:auto;background:#fff;border:2px solid #e5e7eb;border-radius:12px"><title>QR</title><g fill="#111">${rects}</g></svg>`;
 }catch(e){return `<p class="feedback gentle">QR 生成失敗，請用派卷碼入碼。</p>`}
}
function openClassSheet(d){
 curSub=d.subject;grade=d.grade;store.set("grade",grade);curTab="worksheet";view="subject";render();
 const diff=$("#wsDiff"),cnt=$("#wsCount"),typ=$("#wsType"),seed=$("#wsSeed");
 if(diff){diff.value=String(d.diff);cnt.value=String([5,10,15,20].includes(d.count)?d.count:10);
  typ.value=d.type;seed.value=d.code;$("#wsGen").click();logRecent(t("classCode")+" "+d.code)}
}
function classCodeHTML(){
 return `<h2>🧑‍🏫 ${t("classCode")}</h2><p>${t("scanQR")}。派卷碼只含科目年級題量種子，唔含個人資料；QR 喺裝置本機生成，唔經外部服務。</p>
 <div class="q"><h3>${t("teacherMake")}</h3><div class="row">
 <label>${lang==="en"?"Subject":"科目"}<select id="ccSub">${SUBJECTS.map(s=>`<option value="${s.id}">${s.icon} ${esc(s.name[lang])}</option>`).join("")}</select></label>
 <label>${t("grade")}<select id="ccGrade">${[1,2,3,4,5,6].map(g=>`<option ${g===grade?"selected":""}>${g}</option>`).join("")}</select></label>
 <label>${t("difficulty")}<select id="ccDiff"><option value="1">${t("easy")}</option><option value="2" selected>${t("mid")}</option><option value="3">${t("hard")}</option></select></label>
 <label>${t("count")}<select id="ccCount"><option>5</option><option selected>10</option><option>15</option><option>20</option></select></label>
 <label>${t("qtype")}<select id="ccType"><option value="mc">${t("mc")}</option><option value="fill">${t("fill")}</option><option value="match">${t("match")}</option></select></label></div>
 <div class="row"><button id="ccMake">${t("makeCode")}</button></div><div id="ccOut" aria-live="polite"></div></div>
 <div class="q"><h3>${t("studentEnter")}</h3>
 <label class="field">${t("yourCode")}<input id="ccIn" autocomplete="off" placeholder="AQ-math-3210-m-XXXXXX-XX" style="text-transform:uppercase"></label>
 <div class="row"><button id="ccGo">${t("enterCode")}</button></div><p id="ccFb" aria-live="polite"></p></div>`;
}
function bindClassCode(){
 $("#ccMake").onclick=()=>{const code=encodeClassCode({subject:$("#ccSub").value,grade:+$("#ccGrade").value,diff:+$("#ccDiff").value,count:+$("#ccCount").value,type:$("#ccType").value});
  const url=location.origin+location.pathname+"?ws="+encodeURIComponent(code);
  $("#ccOut").innerHTML=`<p style="font-size:1.4rem"><b>${t("yourCode")}：<span id="ccCodeText">${code}</span></b></p>${qrSVG(url)}
   <p>${t("scanQR")}</p><div class="row"><button class="secondary" id="ccCopy">📋 ${t("copyCode")}</button>
   <button class="secondary" id="ccPrint">🖨️ ${t("print")}</button></div><p id="ccCopyFb" aria-live="polite"></p>`;
  $("#ccCopy").onclick=async()=>{try{await navigator.clipboard.writeText(code);$("#ccCopyFb").textContent="✅ "+t("done")}catch{$("#ccCopyFb").textContent="長按派卷碼複製"}};
  $("#ccPrint").onclick=()=>{$("#printArea").innerHTML=`<h1>${t("classCode")}</h1><p style="font-size:28pt"><b>${code}</b></p>${qrSVG(url)}<p>${t("scanQR")}</p>`;window.print()}};
 $("#ccGo").onclick=()=>{const d=decodeClassCode($("#ccIn").value);
  if(!d){$("#ccFb").textContent="⚠️ "+t("codeInvalid");return}openClassSheet(d)};
}

/* ---------- 6. Transition ---------- */
function transitionHTML(){
 return `<h2>🌱 ${t("transition")}</h2>`+Object.values(TRANSITION).map(tr=>
  `<div class="q"><h3>${tr.title}</h3><p class="feedback gentle">${esc(tr.note)}</p>
   ${tr.items.map(([a,b])=>`<div class="q"><b>✅ ${esc(a)}</b><p>${esc(b)}</p></div>`).join("")}</div>`).join("");
}

/* ---------- 9. Print pack ---------- */
function printPack(){
 const band=bandOf(grade);const weekSeed="WEEK-"+new Date().toISOString().slice(0,10);
 const notes=SUBJECTS.map(s=>{const n=NOTES[s.id].find(x=>x[0]===band)||NOTES[s.id][0];
  return `<h2>${s.icon} ${esc(s.name[lang])}：${esc(n[1])}</h2><p>${esc(n[2])}</p><p><b>${t("example")}：</b>${esc(n[3])}</p><p><b>${t("memory")}：</b>${esc(n[5])}</p>`}).join("");
 const wsSub=curSub||"math";const ws=genWorksheet({subject:wsSub,grade,diff:2,count:10,type:"mc",seed:weekSeed,bank:BANK});
 const wsHTML=`<div class="pagebreak"></div><h1>📝 ${esc(sub(wsSub).name[lang])} ${t("worksheet")} P${grade}</h1>`+
  ws.map((q,i)=>`<p>${i+1}. ${esc(q.q)}<br>${q.options.map((o,j)=>"ABCD"[j]+". "+esc(o)).join("　")}</p>`).join("")+
  `<div class="pagebreak"></div><h1>${t("answers")}</h1>`+ws.map((q,i)=>`<p>${i+1}. ${esc(q.answer)} — ${esc(q.explain)}</p>`).join("");
 const cards=store.get("reviewBox",[]).slice(0,20);
 const flashHTML=`<div class="pagebreak"></div><h1>🃏 ${t("flash")}</h1>`+(cards.length?
  cards.map(c=>`<div class="printCard"><p><b>${esc(c.front)}</b></p><p>${esc(c.back)}</p></div>`).join(""):
  SUBJECTS.slice(0,6).map(s=>{const n=NOTES[s.id][0];return `<div class="printCard"><p><b>${esc(s.name[lang])}：${esc(n[1])}</b></p><p>${esc(n[2])}</p></div>`}).join(""));
 $("#printArea").innerHTML=`<h1>🖨️ ${t("printPack")} P${grade}</h1><p>${t("printPackNote")}</p>${notes}${wsHTML}${flashHTML}`;
 window.print();
}

/* ---------- view routing patch ---------- */
const _render12=render;
render=function(){
 const m=$("#main");
 if(view==="mastery"){renderHead();m.innerHTML=masteryHTML();
  $$(".goMasterySub").forEach(b=>b.onclick=()=>{curSub=b.dataset.sub;curTab="notes";view="subject";render()});
  injectSEN();injectProfileSelect();m.focus({preventScroll:true});window.scrollTo(0,0);return}
 if(view==="classcode"){renderHead();m.innerHTML=classCodeHTML();bindClassCode();
  injectSEN();injectProfileSelect();m.focus({preventScroll:true});window.scrollTo(0,0);return}
 if(view==="transition"){renderHead();m.innerHTML=transitionHTML();
  injectSEN();injectProfileSelect();m.focus({preventScroll:true});window.scrollTo(0,0);return}
 _render12();injectProfileSelect();
 /* nav additions */
 const nav=$("#mainNav");
 [["mastery","🗺️ "+t("mastery")],["classcode","🧑‍🏫 "+t("classCode")],["transition","🌱 "+t("transition")]].forEach(([v,l])=>{
  if(!nav.querySelector(`[data-view="${v}"]`)){const b=document.createElement("button");b.dataset.view=v;b.textContent=l;
   b.onclick=()=>{view=v;render()};nav.appendChild(b)}});
 /* home: v1.2 entry cards + profile box */
 if(view==="home"&&!document.getElementById("v12Home")){
  const sec=document.createElement("section");sec.id="v12Home";
  sec.innerHTML=`<h2>✨ v1.2</h2><div class="grid">
   ${[["mastery","🗺️",t("mastery")],["classcode","🧑‍🏫",t("classCode")],["transition","🌱",t("transition")]].map(([v,i,l])=>
    `<button class="card v12Go" data-v="${v}"><h3>${i} ${l}</h3></button>`).join("")}
   <button class="card" id="homePrintPack"><h3>🖨️ ${t("printPack")}</h3><p>${t("printPackNote")}</p></button></div>`+profileBarHTML();
  m.appendChild(sec);
  $$(".v12Go").forEach(b=>b.onclick=()=>{view=b.dataset.v;render()});
  $("#homePrintPack").onclick=printPack;bindProfiles();
 }
 /* subject notes: diagram on top */
 if(view==="subject"&&curTab==="notes"&&DIAGRAMS[curSub]&&!document.getElementById("diagramCard")){
  const d=DIAGRAMS[curSub];const art=document.createElement("article");
  art.className="note";art.id="diagramCard";art.style.setProperty("--c",sub(curSub).color);
  art.innerHTML=`<h3>🖼️ ${t("diagram")}：${esc(d.title)}</h3>${d.svg}<p>${esc(d.desc)}</p>
   <button class="secondary" id="readDiagram">🔊 ${t("readDiagram")}</button>`;
  const firstNote=m.querySelector("article.note");if(firstNote)m.insertBefore(art,firstNote);else m.appendChild(art);
  $("#readDiagram").onclick=()=>speakQueue([d.title+"。"+d.desc],"zh-HK");
 }
 /* dictation bank injector */
 if(view==="dict"&&!document.getElementById("dictBankBox")){
  const band=bandOf(grade);const box=document.createElement("div");box.className="q";box.id="dictBankBox";
  const setOptions=lk=>Object.entries(DICT_BANK[lk].bands).map(([b,sets])=>
   sets.map((s,i)=>`<option value="${lk}|${b}|${i}">${DICT_BANK[lk].label} ${b}：${esc(s.title)}（${s.items.length}）</option>`).join("")).join("");
  box.innerHTML=`<h3>📚 ${t("dictBank")}</h3><p>揀一組即刻載入，唔使貼上；自訂範圍照舊可用。錯字會入 1/3/7 日重溫。</p>
   <div class="row"><label><select id="dictBankSel" aria-label="${t("dictBank")}">${Object.keys(DICT_BANK).map(setOptions).join("")}</select></label>
   <button id="dictBankLoad">${t("loadSet")}</button></div>`;
  m.insertBefore(box,m.children[1]||null);
  const sel=$("#dictBankSel");
  [...sel.options].forEach(o=>{if(o.value.startsWith("chi|"+band))sel.value=o.value});
  $("#dictBankLoad").onclick=()=>{const[lk,b,i]=sel.value.split("|");const set=DICT_BANK[lk].bands[b][+i];
   $("#dictText").value=set.items.join("\n");$("#dictVoice").value=DICT_BANK[lk].voice;$("#dictSplit").click();logRecent(t("dictBank"))};
 }
 /* AI rubric templates */
 if(view==="ai"&&document.getElementById("essayText")&&!document.getElementById("rubricBox")){
  const box=document.createElement("div");box.className="q";box.id="rubricBox";
  box.innerHTML=`<h3>📋 ${t("rubricTpl")}</h3>
   <div class="row"><label><select id="rubricSel" aria-label="${t("rubricTpl")}">${RUBRICS.map(r=>`<option value="${r.id}">${esc(r.name)}</option>`).join("")}</select></label>
   <button class="secondary" id="rubricApply">${t("applyRubric")}</button></div><div id="rubricPoints"></div>`;
  const essay=$("#essayText");essay.closest(".q").insertBefore(box,essay.closest("label"));
  const draw=()=>{const r=RUBRICS.find(x=>x.id===$("#rubricSel").value);
   $("#rubricPoints").innerHTML=`<ul>${r.points.map(p=>`<li>${esc(p)}</li>`).join("")}</ul>`};
  $("#rubricSel").onchange=draw;draw();
  $("#rubricApply").onclick=()=>{const r=RUBRICS.find(x=>x.id===$("#rubricSel").value);
   store.set("rubricText",r.prompt);store.set("rubricName",r.name);
   $("#rubricPoints").innerHTML=`<p class="feedback">✅ ${t("applyRubric")}：${esc(r.name)}（傳送前預覽會顯示準則）</p><ul>${r.points.map(p=>`<li>${esc(p)}</li>`).join("")}</ul>`};
  /* patch preview to include chosen rubric in preview + prompt */
  const origPreview=$("#aiPreview").onclick;
  $("#aiPreview").onclick=()=>{const rubric=store.get("rubricText","");
   if(!rubric)return origPreview();
   const text=$("#essayText").value.trim();const i=+$("#aiUse").value;
   const slots=store.get("aiSlots",[]);const s=slots[i]||{};
   showModal(t("previewSend"),`<p class="feedback gentle">⚠️ ${t("privacyWarn")}</p>
    <p><b>傳送到：</b>${esc(s.endpoint||"（未填）")}（${esc(s.name||"")} / ${esc(s.model||"")}）</p>
    <p><b>${t("rubricTpl")}：</b>${esc(store.get("rubricName",""))}</p>
    <pre style="white-space:pre-wrap">${esc(rubric+"\n\n"+(text||"（無文字）"))}</pre>`,
   [[t("confirmSend"),async()=>{closeModal();$("#aiResult").innerHTML="<p>傳送中…</p>";
     try{const key=sessionStorage.getItem("pq_key"+i)||store.get("aiKey"+i,"");
      const res=await fetch(String(s.endpoint||"").replace(/\/$/,"")+"/chat/completions",{method:"POST",
       headers:{"Content-Type":"application/json",...(key?{Authorization:"Bearer "+key}:{})},
       body:JSON.stringify({model:s.model,messages:[{role:"user",content:rubric+"\n\n"+text}]})});
      const data=await res.json();const out=data.choices?.[0]?.message?.content||JSON.stringify(data).slice(0,500);
      $("#aiResult").innerHTML=`<div class="feedback"><pre style="white-space:pre-wrap">${esc(out)}</pre></div>`;addStar(1);
     }catch(err){$("#aiResult").innerHTML=`<div class="feedback gentle">連線失敗（真 Key／本地服務未驗）：${esc(err.message)}。本機改卷仍可用。</div>`}}],
    [t("back"),closeModal]])};
 }
 /* parent: print pack + profiles */
 if(view==="parent"&&!document.getElementById("parentV12")){
  const sec=document.createElement("section");sec.id="parentV12";
  sec.innerHTML=`<div class="q"><h3>🖨️ ${t("printPack")}</h3><p>${t("printPackNote")}</p>
   <button id="parentPrintPack">${t("printPack")}</button></div>`+profileBarHTML();
  m.appendChild(sec);$("#parentPrintPack").onclick=printPack;bindProfiles();
 }
 /* settings: profiles */
 if(view==="settings"&&!document.getElementById("profileBox")){
  const sec=document.createElement("section");sec.innerHTML=profileBarHTML();m.appendChild(sec);bindProfiles();
 }
};

/* ---------- 7. Search override (trad/simp/english, jump to page) ---------- */
renderSearch=function(m){
 m.innerHTML=`<h2>🔍 ${t("search")}</h2><p>${t("searchScope")}</p>
 <label class="field"><input id="searchIn" type="search" placeholder="${t("searchPh")}" style="width:100%"></label><div id="searchOut"></div>`;
 const notesAug={};SUBJECTS.forEach(s=>{notesAug[s.id]=NOTES[s.id].map((n,i)=>{
  const sum=(typeof NOTE_SUM!=="undefined"&&NOTE_SUM[s.id]&&NOTE_SUM[s.id][i])||["",""];
  return[n[0],n[1],n[2]+" "+sum[0]+" "+sum[1],n[3]]})});
 $("#searchIn").oninput=e=>{const hits=searchAll(e.target.value,{subjects:SUBJECTS,notes:notesAug,res:RES,games:GAMES,
   dictBank:DICT_BANK,diagrams:DIAGRAMS,transition:TRANSITION,rubrics:RUBRICS});
  if(!e.target.value.trim()){$("#searchOut").innerHTML="";return}
  const icon={subject:"📚",note:"📒",resource:"🌐",diagram:"🖼️",game:"🎮",dict:"✍️",transition:"🌱",rubric:"📋"};
  $("#searchOut").innerHTML=hits.map((h,i)=>`<div class="q"><button class="secondary searchGo" data-i="${i}">${icon[h.kind]||"🔍"} ${esc(h.title)}</button>
   <p>${esc(String(h.detail||"").slice(0,120))}</p></div>`).join("")||`<p>${t("noResult")}</p>`;
  $$(".searchGo").forEach(b=>b.onclick=()=>{const h=hits[+b.dataset.i];
   if(h.kind==="resource"&&h.url){window.open(h.url,"_blank","noopener");return}
   if(h.kind==="dict"){view="dict";render();return}
   if(h.kind==="transition"){view="transition";render();return}
   if(h.kind==="rubric"){view="ai";render();return}
   if(h.kind==="game"){view="games";render();return}
   curSub=h.sub;curTab="notes";view="subject";render()})};
};

/* ---------- 10. Real-device fixes ---------- */
/* iOS audio unlock on first gesture; resume AudioContext inside gesture */
let _audioCtx=null;
document.addEventListener("pointerdown",()=>{
 try{if("speechSynthesis"in window)speechSynthesis.getVoices();
  const AC=window.AudioContext||window.webkitAudioContext;
  if(AC){_audioCtx=_audioCtx||new AC();if(_audioCtx.state==="suspended")_audioCtx.resume()}
 }catch(e){}
},{passive:true});
/* viewport height var for iOS Safari toolbars + orientation re-render guard */
function setVH(){document.documentElement.style.setProperty("--vh",(window.innerHeight*0.01)+"px")}
window.addEventListener("resize",setVH);window.addEventListener("orientationchange",()=>setTimeout(setVH,300));setVH();
/* gentle PWA update prompt */
if("serviceWorker"in navigator){
 navigator.serviceWorker.addEventListener("controllerchange",()=>{
  const bar=$("#updateBar");if(!bar)return;
  fetch("version.json",{cache:"no-store"}).then(r=>r.json()).then(v=>{
   if(!v.version||v.version==="1.7.1"||store.get("skipVersion")===v.version)return;
   bar.hidden=false;bar.dataset.version=v.version;
   bar.innerHTML=`✨ ${t("updateAvail")} v${esc(v.version)} <button id="updNow">${t("updateNow")}</button> <button class="secondary" id="updLater">${t("later")}</button>`;
   $("#updNow").onclick=()=>location.reload();
   $("#updLater").onclick=()=>{store.set("skipVersion",v.version);bar.hidden=true};
  }).catch(()=>{});
 });
}
/* class code from QR link ?ws=CODE */
const _wsParam=new URLSearchParams(location.search).get("ws");
if(_wsParam){const d=decodeClassCode(_wsParam);if(d)setTimeout(()=>openClassSheet(d),50)}
injectProfileSelect();
render(); /* re-render so v1.2 views/nav/injections apply on first load */
})();

/* v1.6.0 UI: unified speech engine + status, lazy data16, third games,
   note enrichment, listening quiz, monthly report, class pack, offline pack. */
(function(){
"use strict";
if(typeof PROFILE_KEYS!=="undefined")["monthHist16"].forEach(k=>{
 if(!PROFILE_KEYS.includes(k))PROFILE_KEYS.push(k)});

/* ---- 1. Speech engine install (replaces old speakQueue everywhere) ---- */
let speechBar16=null;
function ensureSpeechBar16(){
 if(speechBar16&&document.body.contains(speechBar16))return speechBar16;
 const bar=document.createElement("div");
 bar.id="speechBar16";bar.hidden=true;
 bar.setAttribute("role","status");bar.setAttribute("aria-live","polite");
 bar.style.cssText="position:fixed;left:8px;right:8px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:60;background:var(--card,#fff);color:var(--ink,#111);border:3px solid var(--accent,#0f766e);border-radius:14px;padding:10px 14px;font-size:1.15rem;box-shadow:0 4px 18px rgba(0,0,0,.25);display:flex;gap:10px;align-items:center;justify-content:space-between";
 bar.innerHTML=`<span id="speechMsg16"></span><button id="speechStop16" class="secondary">⏹ ${t("speechStop")}</button><button id="speechClose16" class="secondary" aria-label="✕">✕</button>`;
 document.body.appendChild(bar);speechBar16=bar;
 bar.querySelector("#speechStop16").onclick=()=>engine16.stop();
 bar.querySelector("#speechClose16").onclick=()=>{speechClosed16=true;engine16.stop();bar.hidden=true;document.body.classList.remove("speech-open")};
 return bar;
}
let speechHideTimer16=null,speechClosed16=false;
function speechStatus16(evt){
 const bar=ensureSpeechBar16();
 if(evt.state==="stopped"&&speechClosed16){bar.hidden=true;document.body.classList.remove("speech-open");return}
 if(evt.state!=="stopped")speechClosed16=false;
 document.body.classList.add("speech-open");const msg=bar.querySelector("#speechMsg16");
 const stopBtn=bar.querySelector("#speechStop16");
 clearTimeout(speechHideTimer16);
 const langName=evt.lang==="zh-CN"?t("putonghua"):evt.lang&&evt.lang.startsWith("en")?t("english"):t("cantonese");
 if(evt.state==="preparing"){bar.hidden=false;stopBtn.hidden=false;
  msg.textContent="🔊 "+t("speechReady")+"（"+langName+"）"}
 else if(evt.state==="speaking"){bar.hidden=false;stopBtn.hidden=false;
  msg.textContent="🔊 "+t("speechSpeaking")+" "+evt.index+"/"+evt.total+"："+evt.text+
   (evt.voiceName?"（"+evt.voiceName+"）":"")}
 else if(evt.state==="novoice"){bar.hidden=false;
  msg.textContent="⚠️ "+t("speechNoVoice")}
 else if(evt.state==="done"){msg.textContent="✅ "+t("speechDone");stopBtn.hidden=true;
  speechHideTimer16=setTimeout(()=>{bar.hidden=true;document.body.classList.remove("speech-open")},2500)}
 else if(evt.state==="stopped"){msg.textContent="⏹ "+t("speechStopped");stopBtn.hidden=true;
  speechHideTimer16=setTimeout(()=>{bar.hidden=true;document.body.classList.remove("speech-open")},2000)}
 else if(evt.state==="unsupported"){bar.hidden=false;stopBtn.hidden=true;
  msg.textContent="⚠️ "+t("speechUnsupported")}
 else if(evt.state==="error"){bar.hidden=false;
  msg.textContent="⚠️ "+(evt.reason==="no-voices"||evt.reason==="never-started"?t("speechNoVoices"):t("speechError")+(evt.message?"（"+evt.message+"）":""))}
 else if(evt.state==="empty"){bar.hidden=false;stopBtn.hidden=true;
  msg.textContent="⚠️ "+t("speechError")}
}
const engine16=createSpeechEngine16({
 synth:("speechSynthesis"in window)?window.speechSynthesis:null,
 Utterance:window.SpeechSynthesisUtterance||null,
 onStatus:speechStatus16});
window.__speechEngine16=engine16;
speakQueue=function(texts,langCode,opts){
 opts=opts||{};
 const sen=(typeof senGet==="function")?senGet():{sound:true,dictRate:0.9,profiles:[]};
 if(langCode==="__fx"&&!sen.sound)return false;
 let rate=opts.rate||sen.dictRate||0.9;
 if((sen.profiles||[]).includes("bigread"))rate=Math.min(rate,0.8);
 return engine16.speak(texts,langCode==="__fx"?"zh-HK":langCode,
  {rate,repeat:opts.repeat||1,maxLen:opts.maxLen});
};
window.stopSpeak16=()=>engine16.stop();
function voiceListHTML16(){
 const vs=engine16.voices();
 const f=c=>{const v=pickVoice16(vs,c);
  return v?esc(v.name)+" ("+esc(v.lang)+")":"—"};
 return `<ul><li>${t("cantonese")} zh-HK：${f("zh-HK")}</li>
 <li>${t("putonghua")} zh-CN：${f("zh-CN")}</li>
 <li>${t("english")} en：${f("en")}</li></ul>
 <p>${lang==="en"?"Voices detected":"偵測到聲線"}：${vs.length}</p>`;
}

/* ---- lazy data16 ---- */
let data16Loaded=typeof BANK3!=="undefined",data16Loading=false;
const NEED16=["subject","games","dict","reading","solve","parent","search",
 "classcode","project","mistakes","coop","quests","readalong"];
function loadData16(){
 if(data16Loaded)return Promise.resolve(true);
 if(data16Loading)return new Promise(r=>{
  const iv=setInterval(()=>{if(data16Loaded){clearInterval(iv);r(true)}},60)});
 data16Loading=true;
 return new Promise(res=>{
  const s=document.createElement("script");s.src="js/data16.js";
  s.onload=()=>{data16Loaded=true;data16Loading=false;res(true)};
  s.onerror=()=>{data16Loading=false;res(false)};
  document.head.appendChild(s);});
}

/* ---- 6. Third games ---- */
let game3Level16=1;
function renderGame3(el,g){
 const qbank=(typeof GAME3_Q!=="undefined"&&GAME3_Q[g.sub])||{};
 const items=qbank[game3Level16]||qbank[1]||[];
 const it=items[Math.floor(Math.random()*items.length)];
 if(!it){el.innerHTML="<p>—</p>";return}
 gameShell(el,g,`<div class="row" role="group" aria-label="${t("gameLevel")}">
  ${[1,2,3].map(l=>`<button class="secondary g3lvl" data-l="${l}" aria-pressed="${l===game3Level16}">${t("gameLevel")} ${l}</button>`).join("")}</div>
  <p style="font-size:1.2rem"><b>${esc(it[0])}</b></p>
  ${it[1].map(o=>`<button class="opt g3opt" data-v="${esc(o)}">${esc(o)}</button>`).join("")}
  <div class="row"><button class="secondary g3hint">💡 ${t("gameHint16")}</button>
  <button class="secondary g3next">🔄 ${t("skip")}</button></div>
  <div class="fb g3fb" aria-live="polite"></div>
  <p>${t("games3Note")}</p>`);
 el.querySelectorAll(".g3lvl").forEach(b=>b.onclick=()=>{
  game3Level16=+b.dataset.l;renderGame3(el,g)});
 el.querySelectorAll(".g3opt").forEach(b=>b.onclick=()=>{
  if(b.dataset.v===it[2])win(el,g);
  else{gentle(el);el.querySelector(".g3fb").innerHTML=
   `<div class="feedback gentle">${t("tryagain")} 💡 ${esc(it[3])}</div>`}});
 el.querySelector(".g3hint").onclick=()=>{
  el.querySelector(".g3fb").innerHTML=
   `<div class="feedback gentle">💡 ${esc(it[3])}</div>`};
 el.querySelector(".g3next").onclick=()=>renderGame3(el,g);
}
const _renderGame16=renderGame;
renderGame=function(el,g){
 if(g&&g.id&&g.id.startsWith("g3-"))return renderGame3(el,g);
 return _renderGame16(el,g);
};

/* ---- 3. Note enrichment injection ---- */
function injectNoteExtra16(m){
 if(view!=="subject"||curTab!=="notes"||!data16Loaded)return;
 if(document.getElementById("noteExtra16"))return;
 const s=sub(curSub);const band=bandOf(grade);
 const bandNotes=NOTES[curSub].map((n,i)=>[n,i]).filter(([n])=>n[0]===band);
 const sec=document.createElement("section");sec.id="noteExtra16";
 sec.innerHTML=`<h3>🏠 ${t("noteLife")}・${t("noteContrast")}</h3>`+
  bandNotes.map(([n,i])=>{const ex=noteExtra16(curSub,i,n);
   return `<article class="note" style="--c:${s.color}"><h4>${esc(n[1])}</h4>
   <p>🏠 <b>${t("noteLife")}：</b>${esc(ex.life)}</p>
   <p>❌ <b>${t("wrongWay")}：</b>${esc(ex.contrast.wrong)}<br>
   ✅ <b>${t("rightWay")}：</b>${esc(ex.contrast.right)}</p></article>`}).join("")+
  `<div class="q"><h4>🔤 ${t("noteVocab")}</h4>
   <ul>${(NOTE_VOCAB16[curSub]||[]).map(([a,b,c])=>
    `<li><b>${esc(a)}</b>・${esc(b)}・${esc(c)}</li>`).join("")}</ul></div>`;
 m.appendChild(sec);
}

/* ---- 5. Listening comprehension injection (dict view) ---- */
let listenIdx16=0;
function injectListen16(m){
 if(view!=="dict"||!data16Loaded||document.getElementById("listen16"))return;
 const item=LISTEN16[listenIdx16%LISTEN16.length];
 const sec=document.createElement("section");sec.id="listen16";sec.className="q";
 sec.innerHTML=`<h3>🎧 ${t("listenQuiz")}・${t("dictSentence")}</h3>
  <div class="row"><button id="listenPlay16">🔊 ${t("listenPlay")}</button>
  <button class="secondary" id="listenNext16">🔄 ${t("skip")}</button></div>
  <p><b>${esc(item.q)}</b></p>
  ${item.options.map(o=>`<button class="opt listenOpt16" data-v="${esc(o)}">${esc(o)}</button>`).join("")}
  <div class="row"><button class="secondary" id="listenHint16">💡 ${t("hint")}</button></div>
  <div class="fb" id="listenFb16" aria-live="polite"></div>`;
 m.appendChild(sec);
 sec.querySelector("#listenPlay16").onclick=()=>speakQueue([item.sentence],item.voice);
 sec.querySelector("#listenNext16").onclick=()=>{listenIdx16++;render()};
 sec.querySelector("#listenHint16").onclick=()=>{
  sec.querySelector("#listenFb16").innerHTML=
   `<div class="feedback gentle">💡 ${esc(item.hint)}</div>`};
 sec.querySelectorAll(".listenOpt16").forEach(b=>b.onclick=()=>{
  const fb=sec.querySelector("#listenFb16");
  if(b.dataset.v===item.answer){fb.innerHTML=`<div class="feedback">⭐ ${t("correct")}</div>`;addStar(1)}
  else fb.innerHTML=`<div class="feedback gentle">${t("tryagain")} 💡 ${esc(item.hint)}</div>`});
}

/* ---- 7+8. Monthly report + class pack injection ---- */
function monthlyData16(){
 const check=store.get("check",{});
 const checkDone=Object.values(check).filter(Boolean).length;
 const checkTotal=SUBJECTS.reduce((a,s)=>a+NOTES[s.id].length,0);
 const stats=store.get("wsStats",{});
 let topError="",topN=0;
 for(const k in stats)for(const e in(stats[k].errors||{}))
  if(stats[k].errors[e]>topN){topN=stats[k].errors[e];topError=e}
 const now=new Date();
 const month=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0");
 const cur={month,grade,stars,checkDone,checkTotal,
  gamesPlayed:Object.keys(store.get("gamesPlayed",{})).length,
  reviewCount:store.get("reviewBox",[]).length,topError,
  subjectName:curSub?sub(curSub).name[lang]:""};
 const hist=store.get("monthHist16",{});
 hist[month]={stars,checkDone,gamesPlayed:cur.gamesPlayed};
 store.set("monthHist16",hist);
 cur.hist=hist;cur.trend=monthTrend16(hist,cur);
 return cur;
}
function injectParent16(m){
 if(view!=="parent"||document.getElementById("monthly16"))return;
 const data=monthlyData16();const text=monthlyReportText16(data);
 const sec=document.createElement("section");sec.id="monthly16";sec.className="q";
 sec.innerHTML=`<h3>🗓️ ${t("monthly")}</h3>
  <pre id="monthlyText16" style="white-space:pre-wrap;font:inherit">${esc(text)}</pre>
  <div class="row"><button id="copyMonthly16">📋 ${t("copyMonthly")}</button>
  <button class="secondary" id="printMonthly16">🖨️ ${t("printMonthly")}</button></div>
  <p id="monthlyFb16" aria-live="polite"></p>`;
 m.appendChild(sec);
 sec.querySelector("#copyMonthly16").onclick=async()=>{
  try{await navigator.clipboard.writeText(text);
   sec.querySelector("#monthlyFb16").textContent="✅ "+t("done")}
  catch(e){sec.querySelector("#monthlyFb16").textContent=text}};
 sec.querySelector("#printMonthly16").onclick=()=>{
  $("#printArea").innerHTML=`<h1>${t("monthly")} P${grade}</h1><pre style="white-space:pre-wrap;font:inherit">${esc(text)}</pre>`;
  window.print()};
}
function injectClassPack16(m){
 if(!["parent","settings","classcode"].includes(view))return;
 if(document.getElementById("classPack16"))return;
 const sec=document.createElement("section");sec.id="classPack16";sec.className="q";
 sec.innerHTML=`<h3>🧑‍🏫 ${t("classPack")}</h3><p>${t("classPackNote")}</p>
  <div class="row">
  <label>${lang==="en"?"Subject":"科目"}<select id="cpSub16">
   ${SUBJECTS.map(s=>`<option value="${s.id}" ${s.id===(curSub||"math")?"selected":""}>${s.icon} ${esc(s.name[lang])}</option>`).join("")}</select></label>
  <label>${t("difficulty")}<select id="cpDiff16">
   <option value="1">${t("easy")}</option><option value="2" selected>${t("mid")}</option>
   <option value="3">${t("hard")}</option></select></label>
  <label>${t("count")}<select id="cpCount16">
   <option>5</option><option selected>10</option><option>15</option></select></label>
  <button id="makeClassPack16">${t("makeClassPack")}</button></div>
  <div id="classPackOut16" aria-live="polite"></div>`;
 m.appendChild(sec);
 sec.querySelector("#makeClassPack16").onclick=()=>{
  const subject=sec.querySelector("#cpSub16").value;
  const diff=+sec.querySelector("#cpDiff16").value;
  const count=+sec.querySelector("#cpCount16").value;
  const pack=classPack16({subject,grade,diff,count,seedBase:"CLASS",
   encode:typeof encodeClassCode==="function"?encodeClassCode:null});
  const sheets=pack.codes.map(c=>{
   if(typeof genTyped==="function"&&typeof TYPED14!=="undefined")
    return genTyped({subject,grade,diff,count,type:c.type,seed:c.seed,
     bank:BANK,typed:TYPED14,genBase:genWorksheet});
   return genWorksheet({subject,grade,diff,count,
    type:["mc","fill","match"].includes(c.type)?c.type:"mc",seed:c.seed,bank:BANK});
  });
  const ansText=answerSheetText16(pack,sheets);
  const out=sec.querySelector("#classPackOut16");
  out.innerHTML=`<h4>${t("classPack")}・${esc(sub(subject).name[lang])} P${grade}</h4>
   <ul>${pack.codes.map(c=>`<li><b>${esc(c.type)}</b>：<code>${esc(c.code)}</code></li>`).join("")}</ul>
   <p>${esc(pack.note)}</p>
   <h4>📋 ${t("projectChecklist")}</h4>
   <ul>${pack.checklist.map(x=>`<li>☐ ${esc(x)}</li>`).join("")}</ul>
   <div class="row"><button class="secondary" id="cpPrintAns16">🖨️ ${t("answerSheet")}</button>
   <button class="secondary" id="cpCopy16">📋 ${t("copyReport")}</button></div>
   <pre style="white-space:pre-wrap;font:inherit">${esc(ansText)}</pre>`;
  out.querySelector("#cpPrintAns16").onclick=()=>{
   $("#printArea").innerHTML=`<h1>${t("answerSheet")}</h1><pre style="white-space:pre-wrap;font:inherit">${esc(ansText)}</pre>`;
   window.print()};
  out.querySelector("#cpCopy16").onclick=async()=>{
   try{await navigator.clipboard.writeText(ansText)}catch(e){}};
 };
}

/* ---- 1+9. Settings: speech test + offline pack ---- */
async function refreshOffline16(el){
 let cached=[];
 try{
  if("caches"in window){
   const keys=await caches.keys();
   for(const k of keys){const c=await caches.open(k);
    const reqs=await c.keys();cached.push(...reqs.map(r=>r.url));}
  }
 }catch(e){}
 const st=offlineStatus16(cached,SUBJECTS.map(s=>s.id));
 el.innerHTML=`<p>${st.ready?"✅ "+t("offlineReady"):"⚠️ "+t("offlineMissing")+
  "（"+st.cachedCount+"/"+st.total+"）"}</p>
  <p>${t("offlineNote16")}</p>
  ${st.missing.length?`<p>${lang==="en"?"Missing":"未下載"}：${esc(st.missing.join("、"))}</p>`:""}
  <ul>${st.subjects.map(r=>{const s=sub(r.id);
   return `<li>${s.icon} ${esc(s.name[lang])}：${r.ready?"✅":"⚠️"} ${esc(r.note)}</li>`}).join("")}</ul>`;
 return st;
}
function injectSettings16(m){
 if(view!=="settings"||document.getElementById("speech16"))return;
 const sec=document.createElement("section");sec.id="speech16";sec.className="q";
 sec.innerHTML=`<h3>🔊 ${t("speechCheck")}</h3>
  <div id="voiceList16">${voiceListHTML16()}</div>
  <div class="row">
  <button id="testYue16">🔊 ${t("speechTest")}・${t("cantonese")}</button>
  <button class="secondary" id="testPth16">🔊 ${t("speechTest")}・${t("putonghua")}</button>
  <button class="secondary" id="testEng16">🔊 ${t("speechTest")}・English</button>
  <button class="secondary" id="stopSpeech16">⏹ ${t("speechStop")}</button></div>
  <p>${lang==="en"?"If you hear nothing: check the silent switch and volume, then tap test again.":
   "聽唔到聲：檢查靜音掣同音量，再撳測試朗讀。"}</p>`;
 m.appendChild(sec);
 sec.querySelector("#testYue16").onclick=()=>{
  sec.querySelector("#voiceList16").innerHTML=voiceListHTML16();
  speakQueue(["你好，呢個係廣東話朗讀測試。慢慢讀，聽唔聽到？"],"zh-HK")};
 sec.querySelector("#testPth16").onclick=()=>
  speakQueue(["你好，这是普通话朗读测试。慢慢读，听得见吗？"],"zh-CN");
 sec.querySelector("#testEng16").onclick=()=>
  speakQueue(["Hello, this is an English reading test. Can you hear me?"],"en");
 sec.querySelector("#stopSpeech16").onclick=()=>engine16.stop();
 const off=document.createElement("section");off.id="offline16";off.className="q";
 off.innerHTML=`<h3>📦 ${t("offlinePack")}</h3>
  <div id="offlineOut16" aria-live="polite">…</div>
  <div class="row"><button id="prepareOffline16">${t("prepareOffline")}</button></div>`;
 m.appendChild(off);
 const out=off.querySelector("#offlineOut16");
 refreshOffline16(out);
 off.querySelector("#prepareOffline16").onclick=async()=>{
  out.innerHTML="<p>⏳ "+t("loadingData")+"</p>";
  try{
   const cache=await caches.open("allsubjectquest-v1.7.1");
   for(const a of OFFLINE_ASSETS16){
    try{const res=await fetch(a,{cache:"reload"});
     if(res.ok)await cache.put(a,res.clone())}catch(e){}}
  }catch(e){}
  refreshOffline16(out);
 };
}

/* ---- routing wrapper ---- */
const _render16=render;
render=function(){
 if(NEED16.includes(view)&&!data16Loaded){
  _render16();
  loadData16().then(ok=>{if(ok&&NEED16.includes(view))render()});
  return;
 }
 _render16();
 const m=$("#main");
 injectNoteExtra16(m);injectListen16(m);injectParent16(m);
 injectClassPack16(m);injectSettings16(m);
 if(view==="home"&&!document.getElementById("v16Home")){
  const sec=document.createElement("section");sec.id="v16Home";
  sec.innerHTML=`<h2>✨ v1.6</h2><div class="grid">
   ${[["games","🎮",t("games3Note")],["dict","🎧",t("listenQuiz")],
      ["parent","🗓️",t("monthly")],["settings","🔊",t("speechTest")]]
    .map(([v,i,l])=>`<button class="card v16Go" data-v="${v}"><h3>${i} ${l}</h3></button>`).join("")}
   </div>`;
  m.appendChild(sec);
  $$(".v16Go").forEach(b=>b.onclick=()=>{view=b.dataset.v;render()});
 }
};
render();
})();

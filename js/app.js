const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem("pq_"+k))??d}catch{return d}},set(k,v){localStorage.setItem("pq_"+k,JSON.stringify(v))}};
let lang=store.get("lang","hant"),grade=store.get("grade",3),mode=store.get("mode","normal");
let view="home",curSub=null,curTab="notes",stars=store.get("stars",0);
const t=k=>(I18N[lang]&&I18N[lang][k])||I18N.hant[k]||k;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const sub=id=>SUBJECTS.find(s=>s.id===id);
function addStar(n=1){stars+=n;store.set("stars",stars);renderHead()}
function logRecent(label){let r=store.get("recent",[]);r=[label,...r.filter(x=>x!==label)].slice(0,8);store.set("recent",r)}
function logGame(subId,name){let g=store.get("gamesPlayed",{});g[subId]=[...new Set([...(g[subId]||[]),name])];store.set("gamesPlayed",g);addStar(1)}
/* speech: gesture unlock, queue, voiceschanged */
let voiceReady=false;
function pickVoice(langCode){const vs=speechSynthesis.getVoices();return vs.find(v=>v.lang&&v.lang.toLowerCase().startsWith(langCode.toLowerCase()))||vs.find(v=>v.lang&&v.lang.toLowerCase().startsWith(langCode.slice(0,2)))||null}
if("speechSynthesis"in window){speechSynthesis.onvoiceschanged=()=>{voiceReady=true}}
function speakQueue(texts,langCode){
 if(!("speechSynthesis"in window)){alert("此裝置不支援朗讀 / Speech not supported");return}
 speechSynthesis.cancel();
 const queue=[...texts];let i=0;
 const next=()=>{if(i>=queue.length)return;const u=new SpeechSynthesisUtterance(queue[i++]);u.lang=langCode;u.rate=0.9;const v=pickVoice(langCode);if(v)u.voice=v;let done=false;const fin=()=>{if(!done){done=true;next()}};u.onend=fin;u.onerror=fin;setTimeout(fin,8000);speechSynthesis.speak(u)};
 setTimeout(next,120); // avoid cancel eating first utterance
}
function voiceCheckHTML(){if(!("speechSynthesis"in window))return"<p>不支援朗讀</p>";const vs=speechSynthesis.getVoices();const f=c=>{const v=pickVoice(c);return v?esc(v.name)+" ("+esc(v.lang)+")":"未偵測到（可能稍後載入）"};return`<ul><li>廣東話 zh-HK：${f("zh-HK")}</li><li>普通話 zh-CN：${f("zh-CN")}</li><li>English en：${f("en")}</li></ul><p>檢查：程式開關、裝置靜音掣、音量。共 ${vs.length} 把聲。</p>`}
function renderHead(){
 document.documentElement.lang=lang==="en"?"en":lang==="hans"?"zh-Hans":"zh-Hant";
 $("#appTitle").textContent=t("app");$("#appSub").textContent=t("sub");
 $$("[data-i]").forEach(e=>e.textContent=t(e.dataset.i));
 const gs=$("#gradeSel");gs.innerHTML=[1,2,3,4,5,6].map(g=>`<option value="${g}" ${g===grade?"selected":""}>P${g}</option>`).join("");
 const ms=$("#modeSel");ms.innerHTML=`<option value="normal" ${mode==="normal"?"selected":""}>${t("normal")}</option><option value="advanced" ${mode==="advanced"?"selected":""}>${t("advanced")}</option>`;
 $("#langSel").value=lang;$("#offlineNote").textContent=t("offline");$("#freeNote").textContent=t("free");
 $("#starsLine").textContent="⭐ "+t("stars")+"："+stars;
 const nav=[["home","🏠 "+t("home")],["plan","🗓️ "+t("plan")],["games","🎮 "+t("games")],["dict","✍️ "+t("dict")],["ai","🤖 "+t("ai")],["parent","👨‍👩‍👧 "+t("parent")],["search","🔍 "+t("search")],["settings","⚙️ "+t("settings")]];
 $("#mainNav").innerHTML=nav.map(([v,l])=>`<button data-view="${v}" ${view===v?'aria-current="page"':""}>${l}</button>`).join("");
 $$("#mainNav button").forEach(b=>b.onclick=()=>{view=b.dataset.view;render()});
 document.body.classList.toggle("big",store.get("bigFont",false));
 document.body.classList.toggle("contrast",store.get("contrast",false));
 document.body.classList.toggle("reduce-motion",store.get("reduceMotion",false)||matchMedia("(prefers-reduced-motion: reduce)").matches);
}
function subjectCard(s){return`<button class="card" style="--c:${s.color};--soft:${s.soft}" data-sub="${s.id}" aria-label="${esc(s.name[lang])}"><span class="tag">${s.icon} ${esc(s.name[lang])}</span><h3>${s.icon} ${esc(s.name[lang])}</h3><p>${esc(s.desc)}</p></button>`}
function render(){renderHead();const m=$("#main");
 if(view==="home"){m.innerHTML=`<section class="hero"><h2>${t("app")}・P${grade}</h2><p>${t("sub")}</p><div class="row"><button id="heroGames">🎮 ${t("games")}</button><button class="secondary" id="heroDict">✍️ ${t("dict")}</button><button class="secondary" id="heroMood">💛 情緒 check-in</button></div></section>
 <h2>${t("notes")} / ${t("worksheet")} / ${t("resources")}</h2><div class="grid">${SUBJECTS.map(subjectCard).join("")}</div>
 <h2>⭐ ${t("fav")}</h2><p>${(store.get("favs",[]).join("、")||"—")}</p><h2>🕘 ${t("recent")}</h2><p>${(store.get("recent",[]).join("、")||"—")}</p>`;
  $("#heroGames").onclick=()=>{view="games";render()};$("#heroDict").onclick=()=>{view="dict";render()};$("#heroMood").onclick=()=>{view="sen";render()};
  $$("[data-sub]").forEach(b=>b.onclick=()=>{curSub=b.dataset.sub;curTab="notes";view="subject";logRecent(sub(curSub).name[lang]);render()});}
 else if(view==="subject")renderSubject(m);
 else if(view==="plan")renderPlan(m);
 else if(view==="games")renderGames(m);
 else if(view==="dict")renderDict(m);
 else if(view==="ai")renderAI(m);
 else if(view==="parent")renderParent(m);
 else if(view==="search")renderSearch(m);
 else if(view==="settings")renderSettings(m);
 m.focus({preventScroll:true});window.scrollTo(0,0);
}
function renderSubject(m){const s=sub(curSub);const band=bandOf(grade);
 const tabs=[["notes","📒 "+t("notes")],["checklist","✅ "+t("checklist")],["worksheet","📝 "+t("worksheet")],["resources","🌐 "+t("resources")],["game","🎮 "+t("play")]];
 let body="";
 if(curTab==="notes"){body=NOTES[curSub].filter(n=>n[0]===band).concat(NOTES[curSub].filter(n=>n[0]!==band)).map(n=>`<article class="note" style="--c:${s.color}"><span class="tag" style="--c:${s.color};--soft:${s.soft}">${n[0]}</span> <button class="secondary favBtn" data-fav="${esc(s.name[lang]+'：'+n[1])}">⭐ ${t("fav")}</button><h3>${esc(n[1])}</h3><p>${esc(n[2])}</p><p><b>${t("example")}：</b>${esc(n[3])}</p><p><b>${t("mistake")}：</b>${esc(n[4])}</p><p><b>${t("memory")}：</b>${esc(n[5])}</p><p><b>${t("selftest")}：</b>${esc(n[6])} <button class="secondary showAns">${t("showAns")}</button> <span hidden>${esc(n[7])}</span></p>${lang!=="hant"&&NOTE_SUM[curSub]?`<p class="feedback gentle">📝 ${t("summaryNote")}：${esc(NOTE_SUM[curSub][NOTES[curSub].indexOf(n)][lang==="hans"?0:1])}</p>`:""}<button class="secondary makeFlash" data-i="${NOTES[curSub].indexOf(n)}">🃏 ${t("makeFlash")}</button> <button class="secondary readNote" data-text="${esc(n[1]+'。'+n[2])}">🔊 ${t("listen")}</button></article>`).join("")}
 else if(curTab==="checklist"){const prog=store.get("check",{});body=NOTES[curSub].map((n,i)=>{const k=curSub+"_"+i;return`<div class="q"><label><input type="checkbox" class="chk" data-k="${k}" ${prog[k]?"checked":""} style="width:28px;height:28px"> <b>${esc(n[1])}</b>（${n[0]}）— ${esc(n[2])}</label></div>`}).join("")+`<button id="parentSummaryBtn">👨‍👩‍👧 ${t("summary")}</button>`}
 else if(curTab==="worksheet"){body=`<div class="q"><div class="row"><label>${t("difficulty")}<select id="wsDiff"><option value="1">${t("easy")}</option><option value="2">${t("mid")}</option><option value="3">${t("hard")}</option></select></label>
 <label>${t("count")}<select id="wsCount"><option>5</option><option selected>10</option><option>15</option><option>20</option></select></label>
 <label>${t("qtype")}<select id="wsType"><option value="mc">${t("mc")}</option><option value="fill">${t("fill")}</option><option value="match">${t("match")}</option></select></label>
 <label>${t("seed")}<input id="wsSeed" value="PQ-${Date.now().toString(36)}"></label></div>
 <div class="row"><button id="wsGen">${t("generate")}</button><button class="secondary" id="wsPrint">🖨️ ${t("print")}</button><button class="secondary" id="wsPrintAns">🖨️ ${t("answers")}</button></div><div id="wsArea"></div></div>`}
 else if(curTab==="resources"){body=RES[curSub].map(r=>`<article class="note" style="--c:${s.color}"><span class="tag" style="--c:${s.color};--soft:${s.soft}">${esc(r.type)}</span><h3><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)} ↗</a></h3><p>${t("access")}：${esc(r.access)}・${t("lang")}：${esc(r.lang)}・${t("grades")}：${esc(r.grades)}・${t("verified")}：${r.verified}</p><p>${t("parentTip")}：${esc(r.parent)}</p></article>`).join("")}
 else if(curTab==="game"){body=`<div class="row">${GAMES.filter(g=>g.sub===curSub).map(g=>`<button class="secondary subGame" data-game="${g.id}">🎮 ${esc(g.name)}</button>`).join("")}</div><div id="gameArea"></div>`}
 m.innerHTML=`<button class="secondary" id="backBtn">← ${t("back")}</button><h2 style="color:${s.color}">${s.icon} ${esc(s.name[lang])} <span class="tag" style="--c:${s.color};--soft:${s.soft}">P${grade}・${band}</span></h2>
 ${curSub==="gs"?'<p class="feedback gentle">常識科過渡期：2025/26 學年起小一及小四分拆為小學科學與小學人文，2027/28 全面推行至所有級別。學校安排以校方公布為準。</p>':""}
 <div class="tabs" role="tablist">${tabs.map(([id,l])=>`<button role="tab" data-tab="${id}" aria-selected="${curTab===id}" style="--c:${s.color}">${l}</button>`).join("")}</div>${body}`;
 $("#backBtn").onclick=()=>{view="home";render()};
 $$("[data-tab]").forEach(b=>b.onclick=()=>{curTab=b.dataset.tab;render()});
 $$(".showAns").forEach(b=>b.onclick=()=>{b.nextElementSibling.hidden=false;addStar(1)});
 $$(".makeFlash").forEach(b=>b.onclick=()=>{const n=NOTES[curSub][+b.dataset.i];addReview({front:s.name[lang]+"："+n[1]+" — "+n[6],back:n[7]+"。"+n[2],src:"note"});b.textContent="🃏 "+t("done")});
 $$(".readNote").forEach(b=>b.onclick=()=>speakQueue([b.dataset.text],curSub==="eng"?"en":curSub==="pth"?"zh-CN":"zh-HK"));
 $$(".favBtn").forEach(b=>b.onclick=()=>{let f=store.get("favs",[]);if(!f.includes(b.dataset.fav))f.push(b.dataset.fav);store.set("favs",f);b.textContent="⭐ "+t("done")});
 $$(".chk").forEach(c=>c.onchange=()=>{let p=store.get("check",{});p[c.dataset.k]=c.checked;store.set("check",p);if(c.checked)addStar(1)});
 const ps=$("#parentSummaryBtn");if(ps)ps.onclick=()=>{view="parent";render()};
 if(curTab==="worksheet")setupWorksheet(s);
 if(curTab==="game"){renderGame($("#gameArea"),GAMES.find(g=>g.sub===curSub));$$(".subGame").forEach(b=>b.onclick=()=>renderGame($("#gameArea"),GAMES.find(g=>g.id===b.dataset.game)))}
}
let currentWS=[];
function setupWorksheet(s){
 const gen=()=>{currentWS=genWorksheet({subject:curSub,grade,diff:+$("#wsDiff").value,count:+$("#wsCount").value,type:$("#wsType").value,seed:$("#wsSeed").value,bank:BANK});
  $("#wsArea").innerHTML=currentWS.map((q,i)=>`<div class="q"><p><b>${i+1}.</b> ${esc(q.q)}</p>${q.options?q.options.map(o=>`<button class="opt" data-q="${i}" data-v="${esc(o)}" aria-pressed="false">${esc(o)}</button>`).join(""):`<input class="fillIn" data-q="${i}" aria-label="answer ${i+1}">`}<div class="fb" id="fb${i}"></div></div>`).join("")+`<button id="wsSubmit">${t("submit")}</button> <button class="secondary" id="wsRest">🌿 ${t("rest")}</button>`;
  $$(".opt").forEach(b=>b.onclick=()=>{$$(`.opt[data-q="${b.dataset.q}"]`).forEach(x=>x.setAttribute("aria-pressed","false"));b.setAttribute("aria-pressed","true")});
  $("#wsRest").onclick=()=>alert("🌿 "+t("rest"));
  $("#wsSubmit").onclick=()=>{let ok=0;currentWS.forEach((q,i)=>{const sel=$(`.opt[data-q="${i}"][aria-pressed="true"]`);const fill=$(`.fillIn[data-q="${i}"]`);const val=sel?sel.dataset.v:fill?fill.value.trim():"";const good=val===q.answer;if(good)ok++;else addReview({front:s.name[lang]+"："+q.q,back:q.answer+"。"+q.explain,src:"worksheet"});$("#fb"+i).innerHTML=`<div class="feedback ${good?"":"gentle"}">${good?"⭐ "+t("correct"):t("tryagain")} ${esc(q.explain)}（${t("answers")}：${esc(q.answer)}）</div>`});addStar(ok);logRecent(s.name[lang]+" "+t("worksheet"))};
 };
 $("#wsGen").onclick=gen;gen();
 const printWS=withAns=>{if(!currentWS.length)gen();$("#printArea").innerHTML=`<h1>${esc(s.name[lang])} ${t("worksheet")} P${grade}</h1><p>${t("seed")}：${esc($("#wsSeed").value)}</p>`+currentWS.map((q,i)=>`<p>${i+1}. ${esc(q.q)}${q.options?"<br>"+q.options.map((o,j)=>"ABCD"[j]+". "+esc(o)).join("　"):"<br>________________"}</p>`).join("")+(withAns?`<div class="pagebreak"></div><h1>${t("answers")}</h1>`+currentWS.map((q,i)=>`<p>${i+1}. ${esc(q.answer)} — ${esc(q.explain)}</p>`).join(""):"");window.print()};
 $("#wsPrint").onclick=()=>printWS(false);$("#wsPrintAns").onclick=()=>printWS(true);
}
/* ---------- Games ---------- */
function gameShell(el,g,inner){const s=sub(g.sub);el.innerHTML=`<article class="note" style="--c:${s.color}"><span class="tag" style="--c:${s.color};--soft:${s.soft}">${s.icon} ${esc(s.name[lang])}</span><h3>🎮 ${esc(g.name)}</h3><p>${esc(g.how)}</p><p>🌿 唔限時・唔排名・唔扣星・隨時休息或換題</p><div class="gbody">${inner}</div><div class="row"><button class="secondary grest">🌿 ${t("rest")}</button><button class="secondary gskip">🔀 ${t("skip")}</button><button class="secondary ghint">💡 ${t("hint")} (<span class="hlv">0</span>/3)</button></div><div class="gfb" aria-live="polite"></div></article>`;
 el.querySelector(".grest").onclick=()=>alert("🌿 "+t("rest"));
 el.querySelector(".gskip").onclick=()=>renderGame(el,g);
 let lv=0;el.querySelector(".ghint").onclick=e=>{lv=Math.min(3,lv+1);el.querySelector(".hlv").textContent=lv;el.querySelector(".gfb").innerHTML=`<div class="feedback gentle">💡 ${["先慢慢看題目，圈出關鍵字。","想想筆記裏的記憶法。","答案就快出現：再看一次選項，刪去明顯不對的。"][lv-1]}</div>`};
}
function win(el,g,msg){el.querySelector(".gfb").innerHTML=`<div class="feedback">⭐ ${t("correct")} ${esc(msg||"")} <button class="secondary" onclick="this.closest('.gfb').innerHTML=''">OK</button></div>`;logGame(g.sub,g.name)}
function gentle(el){el.querySelector(".gfb").innerHTML=`<div class="feedback gentle">${t("tryagain")}</div>`}
function choiceGame(el,g,q,opts,ans){gameShell(el,g,`<p><b>${esc(q)}</b></p>`+shuffle(opts,Math.random).map(o=>`<button class="opt gopt" data-v="${esc(o)}">${esc(o)}</button>`).join(""));
 el.querySelectorAll(".gopt").forEach(b=>b.onclick=()=>b.dataset.v===ans?win(el,g):gentle(el));}
function renderGames(m){m.innerHTML=`<h2>🎮 ${t("games")}</h2><p>${t("games3Note")}，按科目顏色分類。唔限時、唔排名、唔扣星。</p><div class="grid">${GAMES.map(g=>{const s=sub(g.sub);return`<button class="card" style="--c:${s.color};--soft:${s.soft}" data-game="${g.id}"><span class="tag">${s.icon} ${esc(s.name[lang])}</span><h3>🎮 ${esc(g.name)}</h3><p>${esc(g.how)}</p></button>`}).join("")}</div><div id="gameArea"></div>`;
 $$("[data-game]").forEach(b=>b.onclick=()=>{const g=GAMES.find(x=>x.id===b.dataset.game);logRecent(g.name);renderGame($("#gameArea"),g);$("#gameArea").scrollIntoView()});}
function renderGame(el,g){if(g.id.startsWith("g2-"))return renderGame2(el,g);
 const R=Math.random;
 if(g.sub==="chi"){const items=[["興高采烈","非常高興"],["垂頭喪氣","沒精神"],["一言不發","不說話"]];const it=items[Math.floor(R()*3)];
  gameShell(el,g,`<p>配對：「${it[0]}」解作？</p>`+shuffle(items.map(x=>x[1]),R).map(o=>`<button class="opt gopt" data-v="${o}">${o}</button>`).join("")+`<p>句子排序：撳次序排「小明 / 學校 / 去 / 今天」</p><div class="row">${shuffle(["小明","學校","去","今天"],R).map(w=>`<button class="secondary seq" data-v="${w}">${w}</button>`).join("")}</div><p class="seqOut" aria-live="polite"></p>`);
  el.querySelectorAll(".gopt").forEach(b=>b.onclick=()=>b.dataset.v===it[1]?win(el,g):gentle(el));
  let seq=[];el.querySelectorAll(".seq").forEach(b=>b.onclick=()=>{seq.push(b.dataset.v);b.disabled=true;el.querySelector(".seqOut").textContent=seq.join(" ");if(seq.length===4)(seq.join("")==="小明今天去學校"||seq.join("")==="今天小明去學校")?win(el,g,"句子通順！"):gentle(el)});}
 else if(g.sub==="eng"){const words=[["apple","蘋果"],["book","書"],["cat","貓"],["school","學校"]];const w=words[Math.floor(R()*4)];
  gameShell(el,g,`<p>拼字：${w[1]} = <b>${w[0][0]}${"_".repeat(w[0].length-2)}${w[0].slice(-1)}</b></p><div class="row">${shuffle([w[0],...words.filter(x=>x!==w).map(x=>x[0])],R).map(o=>`<button class="opt gopt" data-v="${o}" style="width:auto">${o}</button>`).join("")}</div><p>記憶翻卡：撳卡配對詞與意思</p><div class="row">${shuffle(words.flatMap(x=>x),R).map(o=>`<button class="secondary flip" data-v="${o}">?</button>`).join("")}</div>`);
  el.querySelectorAll(".gopt").forEach(b=>b.onclick=()=>b.dataset.v===w[0]?win(el,g):gentle(el));
  let first=null;el.querySelectorAll(".flip").forEach(b=>b.onclick=()=>{b.textContent=b.dataset.v;if(!first)first=b;else{const pair=words.some(x=>x.includes(first.dataset.v)&&x.includes(b.dataset.v)&&first.dataset.v!==b.dataset.v);if(pair){win(el,g,"配對成功！");first=null}else{const a=first;first=null;setTimeout(()=>{a.textContent="?";b.textContent="?"},900);gentle(el)}}});}
 else if(g.sub==="math"){const a=2+Math.floor(R()*8),b=2+Math.floor(R()*8);choiceGame(el,g,`🌻 乘法花園：${a} × ${b} = ?（答對開花）`,[String(a*b),String(a*b+a),String(a*b-b),String((a+1)*b)],String(a*b));}
 else if(g.sub==="sci"){gameShell(el,g,`<p>🌱 植物模擬（唔係真實驗）：調光照同水，看看生長。</p><label>陽光 <input type="range" id="sun" min="0" max="10" value="5"></label><label>水 <input type="range" id="water" min="0" max="10" value="5"></label><p class="plant" style="font-size:3rem" aria-live="polite">🌱</p><p>🔌 電路開關：<button class="secondary" id="sw" aria-pressed="false">開關 OFF</button> <span class="bulb" style="font-size:2rem">💡（未亮）</span></p><p>${t("safety")}：真電路要由成人陪同，唔好自己接市電。</p>`);
  const upd=()=>{const s=+el.querySelector("#sun").value,w=+el.querySelector("#water").value;el.querySelector(".plant").textContent=(s>=4&&s<=9&&w>=3&&w<=8)?"🌻 長得好！":(w>8?"🥀 水太多":"🌱 慢慢長");if(s>=4&&w>=3&&w<=8)win(el,g,"植物健康生長")};
  el.querySelector("#sun").oninput=upd;el.querySelector("#water").oninput=upd;
  el.querySelector("#sw").onclick=e=>{const on=e.target.getAttribute("aria-pressed")!=="true";e.target.setAttribute("aria-pressed",on);e.target.textContent="開關 "+(on?"ON":"OFF");el.querySelector(".bulb").textContent=on?"💡✨ 亮了！完整電路":"💡（未亮）";if(on)win(el,g,"電路閉合，燈亮了")};}
 else if(g.sub==="hum"){choiceGame(el,g,"🗺️ 香港十八區：沙田屬於哪個分區組別提示？（新界東）",["沙田","中西區","灣仔","油尖旺"], "沙田");}
 else if(g.sub==="gs"){const items=[["膠樽（洗淨）","回收"],["香蕉皮","廚餘"],["用過紙巾","一般垃圾"]];const it=items[Math.floor(R()*3)];choiceGame(el,g,`♻️ 分類回收：「${it[0]}」應放哪裏？`,["回收","廚餘","一般垃圾"],it[1]);}
 else if(g.sub==="pth"){const words=["謝謝","老師","學校","朋友"];const w=words[Math.floor(R()*4)];
  gameShell(el,g,`<button id="pthPlay">🔊 聽普通話詞語</button>`+shuffle(words,R).map(o=>`<button class="opt gopt" data-v="${o}">${o}</button>`).join(""));
  el.querySelector("#pthPlay").onclick=()=>speakQueue([w],"zh-CN");
  el.querySelectorAll(".gopt").forEach(b=>b.onclick=()=>b.dataset.v===w?win(el,g):gentle(el));}
 else if(g.sub==="mus"){gameShell(el,g,`<p>🥁 節奏拍拍：跟住 1-2-3-4 撳拍（可靜音看數字）。</p><div class="row">${[1,2,3,4].map(n=>`<button class="secondary beat" data-n="${n}">${n}</button>`).join("")}</div><p>👂 音高聽辨：<button class="secondary" id="toneA">聽音 A</button> <button class="secondary" id="toneB">聽音 B</button></p><div class="row"><button class="opt gopt" data-v="B" style="width:auto">B 較高</button><button class="opt gopt" data-v="A" style="width:auto">A 較高</button></div>`);
  let expect=1;el.querySelectorAll(".beat").forEach(b=>b.onclick=()=>{beep(440+ +b.dataset.n*60);if(+b.dataset.n===expect){expect++;if(expect>4){win(el,g,"節奏完成！");expect=1}}else gentle(el)});
  el.querySelector("#toneA").onclick=()=>beep(392);el.querySelector("#toneB").onclick=()=>beep(587);
  el.querySelectorAll(".gopt").forEach(b=>b.onclick=()=>b.dataset.v==="B"?win(el,g):gentle(el));}
 else if(g.sub==="art"){gameShell(el,g,`<p>🎨 混色：揀兩隻色</p><div class="row">${["紅","黃","藍","白","黑"].map(c=>`<button class="secondary mix" data-v="${c}">${c}</button>`).join("")}</div><p class="mixOut" aria-live="polite"></p><p>對稱圖案：撳格子上色，左右自動對稱。</p><div class="artgrid">${Array.from({length:64},(_,i)=>`<button class="px" data-i="${i}" aria-label="格 ${i+1}"></button>`).join("")}</div><div class="row"><button class="secondary" id="artDl">⬇️ ${t("download")}</button><button class="secondary" id="artClear">${t("clear")}</button></div>`);
  let picks=[];el.querySelectorAll(".mix").forEach(b=>b.onclick=()=>{picks.push(b.dataset.v);if(picks.length===2){el.querySelector(".mixOut").textContent=`${picks[0]} + ${picks[1]} = ${mixColor(picks[0],picks[1])}`;win(el,g,"混色成功");picks=[]}});
  const cells=el.querySelectorAll(".px");cells.forEach(c=>c.onclick=()=>{const i=+c.dataset.i,r=Math.floor(i/8),col=i%8,mirror=r*8+(7-col);[i,mirror].forEach(j=>cells[j].style.background="#db2777")});
  el.querySelector("#artClear").onclick=()=>cells.forEach(c=>c.style.background="#fff");
  el.querySelector("#artDl").onclick=()=>{const cv=document.createElement("canvas");cv.width=cv.height=400;const x=cv.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,400,400);cells.forEach((c,i)=>{if(c.style.background){x.fillStyle="#db2777";x.fillRect((i%8)*50,Math.floor(i/8)*50,50,50)}});const a=document.createElement("a");a.href=cv.toDataURL("image/png");a.download="my-art.png";a.click();win(el,g,"作品已下載")};}
 else if(g.sub==="pe"){const cards=["原地踏步 30 秒，慢慢呼吸","雙手向上伸展，左右各 5 次","單腳平衡（扶牆）左右各 10 秒","原地輕跳 10 下，累就休息","肩膀畫圈，前後各 5 次"];const c=cards[Math.floor(R()*cards.length)];
  gameShell(el,g,`<p style="font-size:1.4rem">🏃 ${c}</p><p>${t("safety")}：穿合適鞋、空間夠、不舒服即停並告訴成人。唔計分、唔比賽。</p><button id="peDone">✅ ${t("done")}</button>`);
  el.querySelector("#peDone").onclick=()=>win(el,g,"郁動完成，飲啖水休息下");}
 else if(g.sub==="stem"){const walls=[{x:2,y:1},{x:2,y:2},{x:2,y:3}];let pos={x:0,y:2};const goal={x:4,y:2};let cmds=[];
  gameShell(el,g,`<p>🤖 排指令帶機械人去 ⭐（牆要繞過）。鍵盤：方向鍵加指令，Enter 執行。</p><div class="maze" tabindex="0" aria-label="迷宮">${Array.from({length:25},(_,i)=>{const x=i%5,y=Math.floor(i/5);return`<div data-x="${x}" data-y="${y}">${walls.some(w=>w.x===x&&w.y===y)?"🧱":x===goal.x&&y===goal.y?"⭐":x===pos.x&&y===pos.y?"🤖":""}</div>`}).join("")}</div><div class="row">${[["up","⬆️"],["down","⬇️"],["left","⬅️"],["right","➡️"]].map(([d,l])=>`<button class="secondary cmd" data-d="${d}" aria-label="${d}">${l}</button>`).join("")}<button id="mazeRun">▶️ ${t("run")}</button><button class="secondary" id="mazeClear">${t("clear")}</button></div><p class="cmdOut" aria-live="polite"></p>`);
  const draw=()=>{el.querySelectorAll(".maze div").forEach(d=>{const x=+d.dataset.x,y=+d.dataset.y;d.textContent=walls.some(w=>w.x===x&&w.y===y)?"🧱":x===goal.x&&y===goal.y?"⭐":x===pos.x&&y===pos.y?"🤖":""})};
  const add=d=>{cmds.push(d);el.querySelector(".cmdOut").textContent="指令："+cmds.join(" → ")};
  el.querySelectorAll(".cmd").forEach(b=>b.onclick=()=>add(b.dataset.d));
  el.querySelector(".maze").onkeydown=e=>{const map={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"};if(map[e.key]){e.preventDefault();add(map[e.key])}if(e.key==="Enter")el.querySelector("#mazeRun").click()};
  el.querySelector("#mazeClear").onclick=()=>{cmds=[];pos={x:0,y:2};draw();el.querySelector(".cmdOut").textContent=""};
  el.querySelector("#mazeRun").onclick=()=>{pos={x:0,y:2};cmds.forEach(d=>pos=mazeStep(pos,d,walls));draw();(pos.x===goal.x&&pos.y===goal.y)?win(el,g,"到達終點！"):gentle(el)};}
}
let audioCtx=null;
function beep(freq){try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==="suspended")audioCtx.resume();const o=audioCtx.createOscillator(),gn=audioCtx.createGain();o.frequency.value=freq;o.connect(gn);gn.connect(audioCtx.destination);gn.gain.value=0.15;o.start();o.stop(audioCtx.currentTime+0.35)}catch(e){}}
/* ---------- Dictation ---------- */
let dictItems=[];
function renderDict(m){m.innerHTML=`<h2>✍️ ${t("dict")}</h2>
 <div class="q"><label class="field">${t("pasteDict")}<textarea id="dictText" placeholder="學校\n朋友\napple\nbanana">學校
朋友
老師</textarea></label>
 <div class="row"><label>${t("voice")}<select id="dictVoice"><option value="zh-HK">${t("cantonese")}</option><option value="zh-CN">${t("putonghua")}</option><option value="en">${t("english")}</option></select></label>
 <button id="dictSplit">${t("split")}</button><button class="secondary" id="dictShuffle">🔀 ${t("shuffle")}</button><button class="secondary" id="dictListen">🔊 ${t("listen")}</button><button class="secondary" id="dictCover">🙈 ${t("cover")}</button><button class="secondary" id="soundTestBtn">🔊 ${t("soundTest")}</button></div>
 <div id="voiceCheck"></div><div id="dictList"></div></div>
 <div class="q"><h3>${t("checkDict")}</h3><p>逐項輸入你默寫的內容，即時溫和提示：</p><div id="dictInputs"></div><button id="dictCheck">${t("checkDict")}</button><div id="dictResult" aria-live="polite"></div>
 <h3>${t("wrongList")}</h3><div id="wrongArea">${wrongHTML()}</div>
 <div class="row"><button class="secondary" id="dictPrint">🖨️ ${t("printDict")}</button></div></div>`;
 const draw=()=>{$("#dictList").innerHTML=dictItems.map((w,i)=>`<span class="cell dictWord" data-w="${esc(w)}">${esc(w)}</span>`).join("");
  $("#dictInputs").innerHTML=dictItems.map((w,i)=>`<label class="field">${i+1}. <input class="dictIn" data-i="${i}" autocomplete="off"> <span class="dictHint" id="dh${i}"></span></label>`).join("");
  $$(".dictIn").forEach(inp=>inp.oninput=()=>{const target=dictItems[+inp.dataset.i];const c=compareDictation(target,inp.value);$("#dh"+inp.dataset.i).textContent=inp.value?(c.correct===c.total?"⭐":"已啱 "+c.correct+"/"+c.total+" 字，繼續"):""})};
 $("#dictSplit").onclick=()=>{dictItems=splitDictation($("#dictText").value);draw();logRecent(t("dict"))};
 $("#dictShuffle").onclick=()=>{dictItems=shuffle(dictItems,Math.random);draw()};
 $("#dictListen").onclick=()=>{if(!dictItems.length)$("#dictSplit").click();speakQueue(dictItems,$("#dictVoice").value)};
 $("#dictCover").onclick=()=>{$$(".dictWord").forEach(e=>e.textContent=e.textContent.includes("•")?e.dataset.w:"•".repeat([...e.dataset.w].length))};
 $("#soundTestBtn").onclick=()=>{$("#voiceCheck").innerHTML=voiceCheckHTML();speakQueue(["你好，聲音檢查。Hello, sound check."],$("#dictVoice").value)};
 $("#dictCheck").onclick=()=>{let wrong=store.get("wrongWords",[]);let html="",allOk=true;
  dictItems.forEach((w,i)=>{const v=$(`.dictIn[data-i="${i}"]`).value.trim();const c=compareDictation(w,v);if(c.correct<c.total){allOk=false;if(!wrong.some(x=>x.word===w))wrong.push({word:w,dates:nextReviewDates()});addReview({front:t("dict")+"："+w,back:w,src:"dict"})}
   html+=`<p>${i+1}. `+c.cells.map(cell=>`<span class="cell ${cell.ok?"ok":"retry"}" title="${cell.ok?"啱":"再試：你寫了 "+esc(cell.got||"（空）")}">${esc(cell.ch)}${cell.ok?" ✓":" ↻"}</span>`).join("")+"</p>"});
  store.set("wrongWords",wrong);$("#dictResult").innerHTML=html+`<div class="feedback ${allOk?"":"gentle"}">${allOk?"⭐ "+t("correct"):t("tryagain")}</div>`;$("#wrongArea").innerHTML=wrongHTML();addStar(1)};
 $("#dictPrint").onclick=()=>{$("#printArea").innerHTML=`<h1>${t("dict")}</h1>`+dictItems.map((w,i)=>`<p>${i+1}. ____________________</p>`).join("");window.print()};
 $("#dictSplit").click();
}
function wrongHTML(){const w=store.get("wrongWords",[]);return w.length?"<ul>"+w.map(x=>`<li>${esc(x.word)} — 重溫：${x.dates.join("、")}</li>`).join("")+"</ul>":"<p>—</p>"}
/* ---------- AI marking ---------- */
const AI_PRESETS=[["Ollama 本地","http://localhost:11434/v1","","llama3.2"],["LM Studio 本地","http://localhost:1234/v1","","local-model"],["OpenAI 相容（自備）","https://api.openai.com/v1","","gpt-4o-mini"],["自訂端點","","",""]];
function renderAI(m){const adv=mode==="advanced";
 m.innerHTML=`<h2>🤖 ${t("ai")}</h2><p class="feedback gentle">${t("aiNote")}</p>
 <div class="q"><h3>本機改卷（無 Key 照用）</h3><p>工作紙客觀題同默書已可本機即時改。作文可用下面量規自評清單：</p><ul><li>內容切題有例子</li><li>分段清楚有連接詞</li><li>句子完整標點正確</li><li>有自己想法</li></ul></div>
 ${adv?`<div class="q"><h3>BYOK（最多 5 槽）</h3><p>${t("localAI")}</p><p>${t("keyNote")}</p><div id="aiSlots"></div></div>
 <div class="q"><label class="field">${t("essay")}<textarea id="essayText"></textarea></label>
 <label class="field">${t("photo")}<input type="file" id="essayPhoto" accept="image/*"></label><div id="photoPrev"></div>
 <p>${t("rubric")}</p><div class="row"><button id="aiPreview">${t("previewSend")}</button></div><div id="aiResult" aria-live="polite"></div></div>`
 :`<p class="feedback gentle">切換到「進階模式」可設定 AI Key（最多 5 槽，免費／本地優先）。</p>`}`;
 if(!adv)return;
 const slots=store.get("aiSlots",AI_PRESETS.map(p=>({name:p[0],endpoint:p[1],model:p[3],remember:false})));
 const drawSlots=()=>{$("#aiSlots").innerHTML=slots.map((s,i)=>`<div class="q"><b>槽 ${i+1}</b><label class="field">名稱<input data-s="${i}" data-f="name" value="${esc(s.name)}"></label><label class="field">Endpoint<input data-s="${i}" data-f="endpoint" value="${esc(s.endpoint)}"></label><label class="field">Model<input data-s="${i}" data-f="model" value="${esc(s.model)}"></label><label class="field">API Key（本地可空）<input type="password" data-s="${i}" data-f="key" value="${esc(sessionStorage.getItem("pq_key"+i)||store.get("aiKey"+i,""))}" autocomplete="off"></label><label><input type="checkbox" data-s="${i}" data-f="remember" ${s.remember?"checked":""}> 記住 Key（存裝置；預設只存本次）</label></div>`).join("")+`<label class="field">使用槽<select id="aiUse">${slots.map((s,i)=>`<option value="${i}">槽 ${i+1} ${esc(s.name)}</option>`).join("")}</select></label>`;
  $$("#aiSlots input").forEach(inp=>inp.onchange=()=>{const i=+inp.dataset.s,f=inp.dataset.f;if(f==="key"){sessionStorage.setItem("pq_key"+i,inp.value);if(slots[i].remember)store.set("aiKey"+i,inp.value);else localStorage.removeItem("pq_aiKey"+i)}else if(f==="remember"){slots[i].remember=inp.checked;store.set("aiSlots",slots);const k=sessionStorage.getItem("pq_key"+i)||"";if(inp.checked)store.set("aiKey"+i,k);else localStorage.removeItem("pq_aiKey"+i)}else{slots[i][f]=inp.value;store.set("aiSlots",slots)}})};
 drawSlots();
 let photoData="";
 $("#essayPhoto").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{photoData=r.result;$("#photoPrev").innerHTML=`<img src="${photoData}" alt="上載相片預覽" style="max-width:100%;border-radius:12px"><p>OCR：無可靠本機方案，需 AI 視覺模型或手動輸入文字。</p>`};r.readAsDataURL(f)};
 $("#aiPreview").onclick=()=>{const text=$("#essayText").value.trim();const i=+$("#aiUse").value;const s=slots[i];
  showModal(t("previewSend"),`<p class="feedback gentle">⚠️ ${t("privacyWarn")}</p><p><b>傳送到：</b>${esc(s.endpoint||"（未填）")}（${esc(s.name)} / ${esc(s.model)}）</p><pre style="white-space:pre-wrap">${esc(text||"（無文字）")}</pre>${photoData?"<p>＋一張相片（需視覺模型）</p>":""}`,
  [[t("confirmSend"),async()=>{closeModal();$("#aiResult").innerHTML="<p>傳送中…</p>";
    try{const key=sessionStorage.getItem("pq_key"+i)||store.get("aiKey"+i,"");
     const content=[{type:"text",text:`你是溫和的小學老師。按量規（內容、組織、語文、創意）給評語、指出錯處、改進一句、下一小步。唔好給分數。\n\n${text}`}];
     if(photoData)content.push({type:"image_url",image_url:{url:photoData}});
     const res=await fetch(s.endpoint.replace(/\/$/,"")+"/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",...(key?{Authorization:"Bearer "+key}:{})},body:JSON.stringify({model:s.model,messages:[{role:"user",content}]})});
     const data=await res.json();const out=data.choices?.[0]?.message?.content||JSON.stringify(data).slice(0,500);
     $("#aiResult").innerHTML=`<div class="feedback"><pre style="white-space:pre-wrap">${esc(out)}</pre></div>`;addStar(1);
    }catch(err){$("#aiResult").innerHTML=`<div class="feedback gentle">連線失敗（真 Key／本地服務未驗）：${esc(err.message)}。本機改卷仍可用。</div>`}}],
   [t("back"),closeModal]])};
}
function showModal(title,body,btns){$("#modalTitle").textContent=title;$("#modalBody").innerHTML=body;$("#modalBtns").innerHTML="";btns.forEach(([label,fn],i)=>{const b=document.createElement("button");b.textContent=label;if(i>0)b.className="secondary";b.onclick=fn;$("#modalBtns").appendChild(b)});$("#modal").hidden=false;$("#modalBtns button").focus()}
function closeModal(){$("#modal").hidden=true}
/* ---------- Parent / Search / Settings ---------- */
function progressHTML(){const check=store.get("check",{});const games=store.get("gamesPlayed",{});
 return SUBJECTS.map(s=>{const total=NOTES[s.id].length;const done=NOTES[s.id].filter((_,i)=>check[s.id+"_"+i]).length;
 return`<div class="q" style="border-left:10px solid ${s.color}"><b>${s.icon} ${esc(s.name[lang])}</b>：${t("checklist")} ${done}/${total}・🎮 ${(games[s.id]||[]).join("、")||"未玩"}</div>`}).join("")}
function weeklyText(){const check=store.get("check",{});const done=Object.values(check).filter(Boolean).length;const total=SUBJECTS.reduce((n,s)=>n+NOTES[s.id].length,0);
 return weeklyReportText({grade,stars,checkDone:done,checkTotal:total,gamesPlayed:Object.keys(store.get("gamesPlayed",{})).length,reviewCount:store.get("reviewBox",[]).length,subjectName:curSub?sub(curSub).name[lang]:""})}
function renderParent(m){m.innerHTML=`<h2>👨‍👩‍👧 ${t("parent")}</h2><p>${t("summary")}・⭐ ${stars}</p><div class="q"><h3>🗞️ ${t("weeklyReport")}</h3><pre id="weeklyText" style="white-space:pre-wrap;font:inherit">${esc(weeklyText())}</pre><div class="row"><button id="copyWeekly">📋 ${t("copyReport")}</button><button class="secondary" id="weeklyBtn">🖨️ ${t("print")}</button></div><p id="copyFb" aria-live="polite"></p></div>${progressHTML()}<h3>${t("wrongList")}</h3>${wrongHTML()}`;
 $("#copyWeekly").onclick=async()=>{try{await navigator.clipboard.writeText(weeklyText());$("#copyFb").textContent="✅ "+t("done")}catch{$("#copyFb").textContent="長按上面文字複製"}};
 $("#weeklyBtn").onclick=()=>{$("#printArea").innerHTML=`<h1>${t("weeklyReport")} P${grade}</h1><pre style="white-space:pre-wrap;font:inherit">${esc(weeklyText())}</pre>${progressHTML()}`;window.print()};}
function renderSearch(m){m.innerHTML=`<h2>🔍 ${t("search")}</h2><label class="field"><input id="searchIn" type="search" placeholder="${t("searchPh")}" style="width:100%"></label><div id="searchOut"></div>`;
 $("#searchIn").oninput=e=>{const q=e.target.value.trim().toLowerCase();if(!q){$("#searchOut").innerHTML="";return}
  const hits=[];SUBJECTS.forEach(s=>{if(s.name.hant.includes(q)||s.name.en.toLowerCase().includes(q))hits.push(`<div class="q"><button class="secondary goSub" data-sub="${s.id}">${s.icon} ${esc(s.name[lang])}</button></div>`);
   NOTES[s.id].forEach(n=>{if((n[1]+n[2]).toLowerCase().includes(q))hits.push(`<div class="q"><b>${esc(s.name[lang])}</b>：${esc(n[1])} — ${esc(n[2])}</div>`)});
   RES[s.id].forEach(r=>{if(r.title.toLowerCase().includes(q))hits.push(`<div class="q">🌐 <a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a></div>`)})});
  GAMES.forEach(g=>{if(g.name.toLowerCase().includes(q))hits.push(`<div class="q">🎮 ${esc(g.name)} — ${esc(g.how)}</div>`)});
  $("#searchOut").innerHTML=hits.join("")||`<p>${t("noResult")}</p>`;
  $$(".goSub").forEach(b=>b.onclick=()=>{curSub=b.dataset.sub;view="subject";render()})};}
function renderSettings(m){m.innerHTML=`<h2>⚙️ ${t("settings")}</h2><div class="q">
 <label class="field"><input type="checkbox" id="setBig" ${store.get("bigFont",false)?"checked":""}> ${t("fontSize")}（大）</label>
 <label class="field"><input type="checkbox" id="setMotion" ${store.get("reduceMotion",false)?"checked":""}> ${t("reduceMotion")}</label>
 <label class="field"><input type="checkbox" id="setContrast" ${store.get("contrast",false)?"checked":""}> ${t("contrast")}</label>
 <button class="secondary" id="setSound">🔊 ${t("soundTest")}</button><div id="voiceCheck2"></div></div>
 <div class="q"><h3>${t("backup")}</h3><div class="row"><button id="expBtn">${t("exportB")}</button><label class="btn secondary">${t("importB")}<input type="file" id="impFile" accept=".json" hidden></label></div></div>`;
 const bind=(id,key)=>{$(id).onchange=e=>{store.set(key,e.target.checked);renderHead()}};
 bind("#setBig","bigFont");bind("#setMotion","reduceMotion");bind("#setContrast","contrast");
 $("#setSound").onclick=()=>{$("#voiceCheck2").innerHTML=voiceCheckHTML();speakQueue(["你好，聲音檢查。"],"zh-HK")};
 $("#expBtn").onclick=()=>{const data={};Object.keys(localStorage).filter(k=>k.startsWith("pq_")&&!k.includes("aiKey")).forEach(k=>data[k]=localStorage.getItem(k));
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));a.download="allsubjectquest-backup.json";a.click()};
 $("#impFile").onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(txt=>{try{const data=JSON.parse(txt);Object.entries(data).forEach(([k,v])=>{if(k.startsWith("pq_")&&!k.includes("aiKey"))localStorage.setItem(k,v)});alert(t("done"));location.reload()}catch{alert("檔案格式不正確")}})};}
/* ---------- v1.1 plan + flashcards + review box ---------- */
function addReview(card){let box=store.get("reviewBox",[]);if(!box.some(c=>c.front===card.front))box.push({...card,dates:flashSchedule(),done:false});store.set("reviewBox",box.slice(-200))}
function renderPlan(m){const saved=store.get("plan",null);const box=store.get("reviewBox",[]);const due=flashDue(box);
 m.innerHTML=`<h2>🗓️ ${t("plan")}・🃏 ${t("flash")}</h2><p class="feedback gentle">每日 3 小步（筆記→工作紙→遊戲/默書）；攰或 SEN 短步設定自動減量。唔倒數催迫，休息都係計劃一部分。</p>
 <div class="q"><div class="row"><label>${t("notes")}<select id="planSub">${SUBJECTS.map(s=>`<option value="${s.id}" ${saved&&saved.subject===s.id?"selected":""}>${s.icon} ${esc(s.name[lang])}</option>`).join("")}</select></label>
 <label>${t("targetDate")}<input type="date" id="planDate" value="${saved?esc(saved.target||""):""}"></label>
 <button id="planGen">${t("makePlan")}</button></div><div id="planOut"></div></div>
 <div class="q"><h3>🃏 ${t("dueToday")}（${due.length}）・${t("reviewBox")}（${box.length}）</h3><div id="flashOut">${due.length?"":"<p>今日無到期閃卡，去筆記撳「變閃卡」加卡啦。</p>"}</div></div>`;
 const drawPlan=p=>{if(!p)return;const done=store.get("planDone",{});
  $("#planOut").innerHTML=(p.target?`<p>🎯 ${t("targetDate")}：${esc(p.target)}（慢慢嚟，唔使趕）</p>`:"")+p.days.map(d=>`<div class="q"><b>第 ${d.day} 日・${esc(sub(p.subject).name[lang])} ${d.band}</b>${d.steps.map((st,i)=>{const k=p.subject+"_"+d.day+"_"+i;return`<label class="field"><input type="checkbox" class="planStep" data-k="${k}" ${done[k]?"checked":""} style="width:28px;height:28px"> ${esc(st.label)}（約 ${st.mins} 分鐘）</label>`}).join("")}</div>`).join("")+`<p>${esc(p.note)}</p>`;
  $$(".planStep").forEach(c=>c.onchange=()=>{const dd=store.get("planDone",{});dd[c.dataset.k]=c.checked;store.set("planDone",dd);if(c.checked)addStar(1)})};
 drawPlan(saved);
 $("#planGen").onclick=()=>{const sen=typeof senGet==="function"?senGet():{mood:"",profiles:[]};
  const p=planSteps({subject:$("#planSub").value,grade,mood:sen.mood,senProfiles:sen.profiles||[]});p.target=$("#planDate").value;
  store.set("plan",p);drawPlan(p);logRecent(t("plan"))};
 const drawFlash=()=>{const b=store.get("reviewBox",[]);const dd=flashDue(b);const el=$("#flashOut");if(!el)return;
  if(!dd.length){el.innerHTML="<p>⭐ 今日閃卡溫完啦，休息下。</p>";return}
  const c=dd[0];el.innerHTML=`<article class="note"><p style="font-size:1.25rem"><b>${esc(c.front)}</b></p><p class="flashBack" hidden>${esc(c.back)}</p><p>重溫日期：${c.dates.join("、")}</p>
  <div class="row"><button class="secondary" id="flipBtn">🔄 ${t("flipCard")}</button><button id="remBtn">⭐ ${t("remember")}</button><button class="secondary" id="laterBtn">🌿 ${t("againLater")}</button></div></article>`;
  $("#flipBtn").onclick=()=>{el.querySelector(".flashBack").hidden=false};
  $("#remBtn").onclick=()=>{const bb=store.get("reviewBox",[]);const x=bb.find(y=>y.front===c.front);if(x){x.dates=x.dates.filter(d=>d>new Date().toISOString().slice(0,10));if(!x.dates.length)x.done=true}store.set("reviewBox",bb);addStar(1);drawFlash()};
  $("#laterBtn").onclick=()=>{const bb=store.get("reviewBox",[]);const x=bb.find(y=>y.front===c.front);if(x)x.dates=flashSchedule();store.set("reviewBox",bb);drawFlash()}};
 drawFlash();
}
/* ---------- v1.1 second games ---------- */
function renderGame2(el,g){const R=Math.random;const pick=arr=>arr[Math.floor(R()*arr.length)];
 if(g.sub==="chi"){const items=[["河","氵",["河","山","人","口"]],["花","艹",["花","日","月","手"]],["語","言",["語","水","火","木"]]];const it=pick(items);
  choiceGame(el,g,`🔍 部首尋寶：邊個字有「${it[1]}」部首？`,it[2],it[0]);}
 else if(g.sub==="eng"){const trains=[["apple","egg"],["cat","tree"],["dog","goat"]];const it=pick(trains);
  choiceGame(el,g,`🚂 Word Train: ${it[0]} → next word starts with "${it[0].slice(-1)}"`,[it[1],"sun","book","fish"].filter((v,i,a)=>a.indexOf(v)===i),it[1]);}
 else if(g.sub==="math"){const a=18+Math.floor(R()*60),b=18+Math.floor(R()*60);const ans=estimateBand(a+b);
  choiceGame(el,g,`🎯 估算站：${a} + ${b} 大約係邊個範圍？（唔使計準）`,["少過 50","50 至 99","100 至 499","500 或以上"],ans);}
 else if(g.sub==="sci"){const chain=["草","蚱蜢","青蛙","蛇"];let seq=[];
  gameShell(el,g,`<p>🌿 食物鏈排排隊：按「邊個食邊個」次序撳（草先）</p><div class="row">${shuffle(chain,R).map(w=>`<button class="secondary seq2" data-v="${w}">${w}</button>`).join("")}</div><p class="seqOut" aria-live="polite"></p>`);
  el.querySelectorAll(".seq2").forEach(b=>b.onclick=()=>{seq.push(b.dataset.v);b.disabled=true;el.querySelector(".seqOut").textContent=seq.join(" → ");if(seq.length===4)seqCorrect(seq,chain)?win(el,g,"食物鏈啱晒！"):gentle(el)});}
 else if(g.sub==="hum"){const items=[["圖書館","借書閱讀"],["診所","看病"],["公園","運動玩耍"],["街市","買食物"]];const it=pick(items);
  choiceGame(el,g,`🏘️ 「${it[0]}」嘅用途係？`,items.map(x=>x[1]),it[1]);}
 else if(g.sub==="gs"){const items=[["落大雨","帶雨傘"],["酷熱","飲水防曬"],["颱風","留在室內"],["寒冷","穿外套"]];const it=pick(items);
  choiceGame(el,g,`🌦️ 天氣小管家：${it[0]}時應該？`,items.map(x=>x[1]),it[1]);}
 else if(g.sub==="pth"){const items=[["媽媽","一聲"],["老師","三聲"],["朋友","二聲"],["謝謝","四聲"]];const it=pick(items);
  gameShell(el,g,`<button id="pth2Play">🔊 聽普通話</button><p>「${it[0]}」第一個字係幾聲？</p>`+shuffle(["一聲","二聲","三聲","四聲"],R).map(o=>`<button class="opt gopt" data-v="${o}">${o}</button>`).join(""));
  el.querySelector("#pth2Play").onclick=()=>speakQueue([it[0]],"zh-CN");
  el.querySelectorAll(".gopt").forEach(b=>b.onclick=()=>b.dataset.v===it[1]?win(el,g):gentle(el));}
 else if(g.sub==="mus"){const items=[["全音符","4 拍"],["二分音符","2 拍"],["四分音符","1 拍"]];const it=pick(items);
  choiceGame(el,g,`🎵 音符節奏卡：「${it[0]}」有幾多拍？（四分音符=1拍）`,["4 拍","2 拍","1 拍","半拍"],it[1]);}
 else if(g.sub==="art"){const items=[["紅","暖色"],["藍","冷色"],["橙","暖色"],["綠","冷色"]];const it=pick(items);
  choiceGame(el,g,`🎨 冷暖色分家：「${it[0]}」係？`,["暖色","冷色"],it[1]);}
 else if(g.sub==="pe"){gameShell(el,g,`<p style="font-size:1.3rem">🧘 平衡呼吸站：扶牆單腳企，慢慢吸氣數 1-2-3，呼氣數 1-2-3，左右各一次。</p><p>${t("safety")}：唔舒服即停，告訴成人。唔計分。</p><button id="pe2Done">✅ ${t("done")}</button>`);
  el.querySelector("#pe2Done").onclick=()=>win(el,g,"呼吸平衡完成，飲啖水");}
 else if(g.sub==="stem"){let cmds=[];
  gameShell(el,g,`<p>🏭 迴圈小工廠：目標做 3 個⭐。逐次撳定係用迴圈一撳做 3 次？</p><div class="row"><button class="secondary" id="loopOnce">加 ⭐（做1次）</button><button id="loop3">🔁 迴圈重複 3 次</button></div><p class="loopOut" aria-live="polite"></p>`);
  el.querySelector("#loopOnce").onclick=()=>{cmds.push("⭐");el.querySelector(".loopOut").textContent=cmds.join("");if(cmds.length>=3)win(el,g,"做齊 3 個！")};
  el.querySelector("#loop3").onclick=()=>{cmds=["⭐","⭐","⭐"];el.querySelector(".loopOut").textContent="🔁 "+cmds.join("");win(el,g,"迴圈一撳做 3 次，好聰明！")};}
}
/* init */
$("#gradeSel").onchange=e=>{grade=+e.target.value;store.set("grade",grade);render()};
$("#modeSel").onchange=e=>{mode=e.target.value;store.set("mode",mode);render()};
$("#langSel").onchange=e=>{lang=e.target.value;store.set("lang",lang);render()};
const params=new URLSearchParams(location.search);
if(params.get("view"))view=params.get("view");
if(params.get("sub")){curSub=params.get("sub");view="subject";curTab=params.get("tab")||"notes"}
render();
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
/* gentle update check (silent offline) */
fetch("version.json",{cache:"no-store"}).then(r=>r.json()).then(v=>{if(v.version&&v.version!=="1.7.1"&&store.get("skipVersion","")!==v.version){const bar=$("#updateBar");bar.hidden=false;bar.dataset.version=v.version;bar.innerHTML=`<span>${t("updateAvail")} v${esc(v.version)}</span><button id="updNow">${t("updateNow")}</button><button class="secondary" id="updLater">${t("later")}</button>`;
 $("#updNow").onclick=()=>location.reload();$("#updLater").onclick=()=>{store.set("skipVersion",v.version);bar.hidden=true}}}).catch(()=>{});

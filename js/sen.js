/* SEN personalisation centre — functional needs, no diagnostic labels, device-only */
const SEN_PROFILES=[
["quiet","🧘 安靜專注","低刺激、固定流程、視覺日程、無突然聲音閃動"],
["short","👣 短步挑戰","一次一件事、2-3分鐘一小步、即時正向回饋、郁動休息提醒"],
["bigread","🔠 大字朗讀","特大字、寬行距字距、朗讀慢速重播"],
["cards","🃏 圖卡溝通","極短句、圖示+文字雙標籤"],
["captions","👀 全字幕/視覺提示","聲音提示必有視覺代替"],
["bigbtn","🖐️ 大掣操作","特大按鈕、防誤觸、鍵盤友善"],
["calm","💛 安心陪伴","情緒 check-in 調題量、冷靜小站、隨時休息跳過"]];
function senGet(){return store.get("sen",{profiles:[],font:1,line:1,ruler:false,highlight:false,pinyin:false,syllable:false,sound:true,volume:0.5,dark:false,lowStim:false,dictRate:0.9,dictRepeat:2,mood:""})}
function senApply(){const s=senGet();const b=document.body;
 b.classList.toggle("sen-quiet",s.profiles.includes("quiet")||s.lowStim);
 b.classList.toggle("sen-short",s.profiles.includes("short"));
 b.classList.toggle("sen-bigread",s.profiles.includes("bigread"));
 b.classList.toggle("sen-cards",s.profiles.includes("cards"));
 b.classList.toggle("sen-bigbtn",s.profiles.includes("bigbtn"));
 b.classList.toggle("sen-dark",s.dark);
 b.style.setProperty("--fs",[18,21,24][s.font]+"px");
 b.style.setProperty("--lh",[1.65,1.9,2.2][s.line]);
 let ruler=document.getElementById("readingRuler");
 if(s.ruler&&!ruler){ruler=document.createElement("div");ruler.id="readingRuler";ruler.setAttribute("aria-hidden","true");document.body.appendChild(ruler);
  document.addEventListener("pointermove",e=>{const r=document.getElementById("readingRuler");if(r)r.style.top=(e.clientY-28)+"px"});}
 if(!s.ruler&&ruler)ruler.remove();
}
function renderSEN(m){const s=senGet();
 m.innerHTML=`<h2>💛 SEN 個人化設定中心</h2><p>按功能需要揀，可組合、隨時改、只存裝置。唔用診斷標籤，唔做診斷或治療。家長／老師可代設。</p>
 <div class="grid">${SEN_PROFILES.map(([id,name,desc])=>`<button class="card senProfile" data-id="${id}" aria-pressed="${s.profiles.includes(id)}" style="--c:#0f766e;--soft:#ccfbf1"><h3>${name}</h3><p>${desc}</p><p>${s.profiles.includes(id)?"✅ 已開啟":"撳開啟"}</p></button>`).join("")}</div>
 <div class="q"><h3>👀 視覺日程（固定流程）</h3><p style="font-size:1.3rem">🏠 首頁 → 📚 揀科 → 📒 筆記 → 📝 工作紙 → 🎮 遊戲 → 🌿 休息 → 👨‍👩‍👧 家長摘要</p><p>下一步會發生咩：每頁只做一件事，返回／休息／繼續永遠喺底部搵到。進度講「做咗幾多」，唔倒數。</p></div>
 <div class="q"><h3>📖 讀寫支援</h3>
 <label class="field">字體大小 <select id="senFont"><option value="0">標準</option><option value="1">大</option><option value="2">特大</option></select></label>
 <label class="field">行距 <select id="senLine"><option value="0">標準</option><option value="1">寬</option><option value="2">特寬</option></select></label>
 <label class="field"><input type="checkbox" id="senRuler"> 閱讀尺／專注遮罩（跟手指/滑鼠）</label>
 <label class="field"><input type="checkbox" id="senPinyin"> 拼音／粵拼輔助提示（中文/普通話筆記顯示提示）</label>
 <label class="field"><input type="checkbox" id="senSyllable"> 英文音節拆分提示（如 ap-ple）</label>
 <label class="field">默書朗讀速度 <select id="senRate"><option value="0.7">慢</option><option value="0.9">中</option><option value="1.1">快</option></select></label>
 <label class="field">默書重播次數 <select id="senRepeat"><option>1</option><option>2</option><option>3</option></select></label>
 <p>🎤 語音輸入：${("webkitSpeechRecognition"in window||"SpeechRecognition"in window)?"此瀏覽器支援，可在默書頁試用（需允許麥克風）":"此瀏覽器不支援語音輸入，可打字或請家長代打（誠實標示）"}</p></div>
 <div class="q"><h3>🎨 感官與操作</h3>
 <label class="field"><input type="checkbox" id="senDark"> 深色模式</label>
 <label class="field"><input type="checkbox" id="senLow"> 低刺激配色＋減少動畫</label>
 <label class="field"><input type="checkbox" id="senSound"> 音效開關</label>
 <label class="field">音量 <input type="range" id="senVol" min="0" max="1" step="0.1"></label>
 <p>科目唔淨靠顏色：每科有圖示＋文字標籤。拖拉必有撳選替代，鍵盤可全操作，觸控目標 ≥56px。</p></div>
 <div class="q"><h3>💛 情緒 check-in</h3><p>而家感覺點？（調節今日題量，唔記錄分數）</p><div class="row">${[["😊","開心，正常題量"],["😐","一般，少啲題"],["😴","攰，先休息/玩遊戲"],["😟","有啲擔心，慢慢嚟"]].map(([e,l])=>`<button class="secondary moodBtn" data-m="${l}">${e} ${l}</button>`).join("")}</div><p id="moodOut" aria-live="polite">${esc(s.mood||"")}</p>
 <h3>🌿 冷靜小站</h3><p>慢慢呼吸：吸氣 4 秒、停 2 秒、呼氣 4 秒。隨時休息、跳過、換題都得。</p><button class="secondary" id="breathBtn">開始呼吸練習（視覺提示）</button><p id="breathOut" style="font-size:2rem" aria-live="polite"></p></div>
 <div class="q"><h3>👨‍👩‍👧 家長／老師</h3><p>只睇進度同掌握情況，建議下一小步；唔顯示排名。列印大字黑白友善版：</p>
 <div class="row"><button id="senPrint">🖨️ 列印大字工作紙（黑白）</button><button class="secondary" id="senExport">匯出 SEN 設定</button><label class="btn secondary">匯入設定<input type="file" id="senImport" accept=".json" hidden></label></div>
 <p>SEN 官方資源：<a href="https://www.hkedcity.net/edbosp" target="_blank" rel="noopener noreferrer">教育局一站式學與教資源平台（特殊教育需要）↗</a>（需教師／學校帳戶登入；核實 2026-12-21）</p></div>`;
 const save=()=>{store.set("sen",s);senApply()};
 $$(".senProfile").forEach(b=>b.onclick=()=>{const id=b.dataset.id;s.profiles=s.profiles.includes(id)?s.profiles.filter(x=>x!==id):[...s.profiles,id];save();renderSEN(m)});
 const bindSel=(id,key,num)=>{const el=$(id);el.value=String(s[key]);el.onchange=()=>{s[key]=num?+el.value:el.value;save()}};
 bindSel("#senFont","font",true);bindSel("#senLine","line",true);bindSel("#senRate","dictRate",true);bindSel("#senRepeat","dictRepeat",true);
 const bindChk=(id,key)=>{const el=$(id);el.checked=!!s[key];el.onchange=()=>{s[key]=el.checked;if(key==="lowStim")store.set("reduceMotion",el.checked);save();renderHead()}};
 bindChk("#senRuler","ruler");bindChk("#senPinyin","pinyin");bindChk("#senSyllable","syllable");bindChk("#senDark","dark");bindChk("#senLow","lowStim");bindChk("#senSound","sound");
 $("#senVol").value=s.volume;$("#senVol").oninput=e=>{s.volume=+e.target.value;save()};
 $$(".moodBtn").forEach(b=>b.onclick=()=>{s.mood=b.dataset.m;save();$("#moodOut").textContent="💛 "+s.mood+"。記住隨時可以休息。"});
 $("#breathBtn").onclick=()=>{const seq=["吸氣… 1 2 3 4","停… 1 2","呼氣… 1 2 3 4","做得好 🌿"];let i=0;const step=()=>{$("#breathOut").textContent=seq[i];i++;if(i<seq.length)setTimeout(step,document.body.classList.contains("reduce-motion")?800:2000)};step()};
 $("#senPrint").onclick=()=>{const ws=genWorksheet({subject:curSub||"math",grade,diff:1,count:5,type:"mc",seed:"SEN",bank:BANK});
  $("#printArea").innerHTML=`<div style="font-size:20pt;color:#000"><h1>大字工作紙 P${grade}</h1>`+ws.map((q,i)=>`<p>${i+1}. ${esc(q.q)}<br>${(q.options||[]).join("　")}</p>`).join("")+"</div>";window.print()};
 $("#senExport").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:"application/json"}));a.download="sen-settings.json";a.click()};
 $("#senImport").onchange=e=>{const f=e.target.files[0];if(f)f.text().then(txt=>{try{store.set("sen",JSON.parse(txt));senApply();renderSEN(m)}catch{alert("檔案格式不正確")}})};}
/* bottom big-icon nav + SEN nav entry + rest always available */
function injectSEN(){
 const nav=document.getElementById("mainNav");
 if(nav&&!document.getElementById("senNavBtn")){const b=document.createElement("button");b.id="senNavBtn";b.textContent="💛 SEN 設定";b.onclick=()=>{view="sen";render()};nav.appendChild(b)}
 if(!document.getElementById("bottomNav")){const bn=document.createElement("nav");bn.id="bottomNav";bn.setAttribute("aria-label","底部導航");
  bn.innerHTML=[["home","🏠","首頁"],["games","🎮","遊戲"],["dict","✍️","默書"],["sen","💛","SEN"],["parent","👨‍👩‍👧","家長"]].map(([v,i,l])=>`<button data-bv="${v}"><span class="bnIcon" aria-hidden="true">${i}</span><span class="bnLabel">${l}</span></button>`).join("")+`<button id="restBtn"><span class="bnIcon" aria-hidden="true">🌿</span><span class="bnLabel">休息</span></button>`;
  document.body.appendChild(bn);
  bn.querySelectorAll("[data-bv]").forEach(b=>b.onclick=()=>{view=b.dataset.bv;render()});
  bn.querySelector("#restBtn").onclick=()=>alert("🌿 休息一下，飲啖水，望下遠處。準備好先繼續。");}
 senApply();
}
const _render=render;
render=function(){if(view==="sen"){renderHead();renderSEN($("#main"));injectSEN();return}_render();injectSEN()};
/* dictation speed/repeat + sound toggle hooks */
const _speak=speakQueue;
speakQueue=function(texts,langCode){const s=senGet();if(!s.sound&&langCode==="__fx")return;_speak(texts,langCode)};
injectSEN();
if(new URLSearchParams(location.search).get("view")==="sen"){view="sen";render()}
if(params.get("selftest")){setTimeout(()=>{document.title="OVERFLOW:"+(document.documentElement.scrollWidth-innerWidth)+" W:"+innerWidth},300)}

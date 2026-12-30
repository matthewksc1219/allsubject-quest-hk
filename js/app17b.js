/* v1.7 booster centre: 10 strengthening resources + 10 companion items.
   Grouped entry, details collapsed, general-mode friendly. */
(function(){
"use strict";
const L=(h,hs,e)=>lang==="en"?e:lang==="hans"?hs:h;
const LISTEN17=[
{voice:"zh-HK",label:"廣東話",sentences:["今日天氣晴朗。","小明同妹妹去公園玩。","佢哋帶咗水同三文治。","玩完記得收拾好先返屋企。"],
 q:"小明同邊個去公園？",options:["妹妹","老師","鄰居"],answer:"妹妹"},
{voice:"en",label:"English",sentences:["Today is sunny.","May and Tom go to the park.","They bring water and sandwiches.","They tidy up before going home."],
 q:"What do they bring?",options:["Water and sandwiches","Books","A ball"],answer:"Water and sandwiches"},
{voice:"zh-CN",label:"普通話",sentences:["今天天气晴朗。","小明和妹妹去公园玩。","他们带了水和三明治。","玩完记得收拾好再回家。"],
 q:"小明和谁去公园？",options:["妹妹","老师","邻居"],answer:"妹妹"}];
const ESSAY17={title:"原創範文：《一次難忘的戶外學習》",
sentences:[["清晨，陽光輕輕灑在校園裏，我們懷着興奮的心情集合。","開頭交代時間同心情，畫面感即刻出嚟。"],
["老師提醒我們：觀察要用眼、用耳，也要用心記錄。","用說話帶出主題，唔使自己硬講道理。"],
["在濕地公園，我第一次近距離看見白鷺，牠的羽毛像雪一樣白。","比喻令描寫更生動。"],
["雖然走了一整天有點累，但我學會了珍惜大自然。","結尾寫感受同得著，呼應開頭。"]]};
const PHRASES17=[["興高采烈","形容非常高興","聽到好消息，大家興高采烈。"],
["專心致志","全神貫注","他專心致志地做實驗。"],
["栩栩如生","描寫得像真的一樣","這幅畫把小鳥畫得栩栩如生。"],
["循序漸進","按次序慢慢進步","溫習要循序漸進，唔好急。"]];
const CHART17={title:"圖表判讀：同學最喜歡的水果",
data:[["蘋果",12],["香蕉",8],["橙",10],["提子",6]],
qs:[{q:"邊種水果最多同學喜歡？",options:["蘋果","香蕉","提子"],answer:"蘋果"},
{q:"喜歡橙的比香蕉多幾多位？",options:["2位","4位","18位"],answer:"2位"},
{q:"四種水果合共幾多位同學？",options:["36位","30位","40位"],answer:"36位"}]};
const QUESTS17B=[
{icon:"🍎",title:"食物冒險",tasks:["認識五穀、蔬果、肉魚蛋奶各一樣","設計一份均衡午餐","講出少吃高糖零食的原因"]},
{icon:"🚌",title:"交通冒險",tasks:["認識三種公共交通工具","練習乘車禮儀：排隊、讓座","設計安全上學路線"]},
{icon:"🏮",title:"節日冒險",tasks:["認識一個傳統節日的習俗","講一個節日故事","做一張節日心意卡"]}];
function daily17(){
 const notes=window.__notesAll17?window.__notesAll17():null;
 const pool=[];
 SUBJECTS.forEach(s=>{(NOTES[s.id]||[]).forEach(n=>
  pool.push({sub:s,q:n[6],a:n[7],title:n[1]}))});
 const d=new Date();const seed=d.getFullYear()*372+(d.getMonth()+1)*31+d.getDate();
 return pool[seed%pool.length];
}
function boostHTML(){
 const daily=daily17();
 const check=store.get("check",{});
 const checkDone=Object.values(check).filter(Boolean).length;
 const gamesPlayed=Object.keys(store.get("gamesPlayed",{})).length;
 const badges=[
  ["⭐",L("星星收集者","星星收集者","Star collector"),stars>=10],
  ["📒",L("筆記探索者","笔记探索者","Note explorer"),checkDone>=5],
  ["🎮",L("遊戲小玩家","游戏小玩家","Game player"),gamesPlayed>=3],
  ["🃏",L("溫習好習慣","温习好习惯","Review habit"),store.get("reviewBox",[]).length>=3],
  ["🧭",L("課程探險家","课程探险家","Curriculum explorer"),true]];
 const maxC=Math.max(...CHART17.data.map(d=>d[1]));
 return `<h2>🚀 ${L("加強資源中心","加强资源中心","Booster Centre")}</h2>
 <p>${L("慢慢揀一樣做就得，唔使一次過做晒。","慢慢选一样做就可以，不用一次做完。","Pick one thing at a time — no rush.")}</p>

 <details class="q" open><summary>🌟 ${L("每日一題／每日詞彙","每日一题／每日词汇","Daily question / word")}</summary>
  <p><b>${daily.sub.icon} ${esc(daily.sub.name[lang])}・${esc(daily.title)}</b></p>
  <p>${esc(daily.q)}</p>
  <button class="secondary" id="dailyAns17">${t("showAns")}</button>
  <span id="dailyAnsOut17" hidden>${esc(daily.a)}</span>
  <p>${L("今日做一題就夠，聽日再嚟。","今天做一题就够，明天再来。","One question today is enough.")}</p></details>

 <details class="q"><summary>🗺️ 1. ${L("概念圖／思維導圖","概念图／思维导图","Concept maps")}</summary>
  <div class="row"><label>${L("科目","科目","Subject")}<select id="cmSub17">
   ${SUBJECTS.map(s=>`<option value="${s.id}">${s.icon} ${esc(s.name[lang])}</option>`).join("")}</select></label>
  <label>${t("grade")}<select id="cmGrade17">${[1,2,3,4,5,6].map(g=>
   `<option value="${g}" ${g===grade?"selected":""}>P${g}</option>`).join("")}</select></label>
  <button class="secondary" id="cmGo17">${L("顯示概念圖","显示概念图","Show map")}</button></div>
  <div id="cmOut17"></div></details>

 <details class="q"><summary>🃏 2. ${L("詞彙／公式／地圖卡（可列印朗讀）","词汇／公式／地图卡（可打印朗读）","Vocab / formula / map cards")}</summary>
  <div id="cardOut17"></div>
  <div class="row"><button class="secondary" id="cardPrint17">🖨️ ${t("print")}</button>
  <button class="secondary" id="cardRead17">🔊 ${t("listen")}</button></div></details>

 <details class="q"><summary>🎧 3. ${L("聆聽練習（中英普慢速）","聆听练习（中英普慢速）","Listening practice")}</summary>
  ${LISTEN17.map((x,i)=>`<div class="q"><h4>${x.label}</h4>
   <div class="row"><button class="secondary lisPlay17" data-i="${i}">🔊 ${L("慢速逐句聽","慢速逐句听","Listen slowly")}</button>
   <button class="secondary lisTxt17" data-i="${i}">${L("文字稿開關","文字稿开关","Transcript")}</button></div>
   <p id="lisTxt17-${i}" hidden>${x.sentences.map(esc).join(" ")}</p>
   <p><b>${esc(x.q)}</b></p>
   ${x.options.map(o=>`<button class="opt lisOpt17" data-i="${i}" data-v="${esc(o)}">${esc(o)}</button>`).join("")}
   <div class="fb" id="lisFb17-${i}" aria-live="polite"></div></div>`).join("")}</details>

 <details class="q"><summary>🔆 4. ${L("逐句朗讀高亮","逐句朗读高亮","Read-along highlighting")}</summary>
  <p>${ESSAY17.sentences.map((s,i)=>
   `<button class="secondary hlSent17" data-i="${i}" style="margin:4px">${esc(s[0])}</button>`).join("")}</p>
  <p>${L("撳一句就高亮兼朗讀嗰句。","按一句就高亮并朗读那句。","Tap a sentence to highlight and hear it.")}</p></details>

 <details class="q"><summary>✍️ 5. ${L("好詞好句＋原創範文庫","好词好句＋原创范文库","Good phrases & model essays")}</summary>
  ${PHRASES17.map(p=>`<p><b>${esc(p[0])}</b>：${esc(p[1])}<br>${L("例句","例句","Example")}：${esc(p[2])}</p>`).join("")}
  <h4>${esc(ESSAY17.title)}</h4>
  ${ESSAY17.sentences.map(s=>`<p>${esc(s[0])}<br><span class="feedback gentle">💡 ${esc(s[1])}</span></p>`).join("")}</details>

 <details class="q"><summary>📊 6. ${L("圖表判讀練習","图表判读练习","Chart reading")}</summary>
  <h4>${esc(CHART17.title)}</h4>
  ${CHART17.data.map(d=>`<p>${esc(d[0])} <span aria-hidden="true">${"█".repeat(Math.round(d[1]/maxC*20))}</span> ${d[1]}</p>`).join("")}
  ${CHART17.qs.map((q,i)=>`<div class="q"><p><b>${esc(q.q)}</b></p>
   ${q.options.map(o=>`<button class="opt chartOpt17" data-i="${i}" data-v="${esc(o)}">${esc(o)}</button>`).join("")}
   <div class="fb" id="chartFb17-${i}" aria-live="polite"></div></div>`).join("")}</details>

 <details class="q"><summary>🔎 7. ${L("專題研習鷹架＋家長卡","专题研习鹰架＋家长卡","Project scaffold")}</summary>
  <ol>${["定問題：我想知甚麼？","搵資料：書、網站、訪問，記低來源",
   "整理：分類、做圖表","表達：海報或口頭分享","反思：學到甚麼、下次點改"]
   .map(x=>`<li><label><input type="checkbox" style="width:26px;height:26px"> ${x}</label></li>`).join("")}</ol>
  <p class="feedback gentle">👨‍👩‍👧 ${L("家長卡：陪孩子定問題同搵來源，唔代做；讚過程唔只讚結果。","家长卡：陪孩子定问题和找来源，不代做；赞过程不只赞结果。","Parent card: help frame the question and sources; praise the process.")}</p></details>

 <details class="q"><summary>🧩 8. ${L("錯題智能溫習路徑","错题智能温习路径","Mistake review path")}</summary>
  <p>${L("重溫箱現有","重温箱现有","Review box")} ${store.get("reviewBox",[]).length} ${L("張卡。路徑：睇筆記 → 溫習卡 → 範疇小遊戲 → 再做工作紙。","张卡。路径：看笔记 → 温习卡 → 范畴小游戏 → 再做工作纸。","cards. Path: notes → flashcards → strand game → worksheet.")}</p>
  <div class="row"><button class="secondary go17" data-v="curriculum">🧭 ${t("curriculum")}</button>
  <button class="secondary go17" data-v="plan">🃏 ${t("plan")}</button>
  <button class="secondary go17" data-v="mistakes">📕 ${t("mistakes")}</button>
  <button class="secondary go17" data-v="games">🎮 ${t("games")}</button></div></details>

 <details class="q"><summary>📝 9. ${L("考試技巧專區（唔催迫唔排名）","考试技巧专区（不催迫不排名）","Exam skills (gentle)")}</summary>
  <ul>${["先睇晒全卷，揀識做嘅先做","圈出題目關鍵字，睇清問甚麼","唔識先跳過，最後先返嚟諗",
   "做完檢查單位、標點同有冇漏題","瞓夠、食早餐，深呼吸慢慢嚟"]
   .map(x=>`<li>${x}</li>`).join("")}</ul>
  <p>${L("分數唔代表你嘅價值，盡力就好。","分数不代表你的价值，尽力就好。","Scores do not define your worth.")}</p></details>

 <details class="q"><summary>📚 10. ${L("親子共讀書單（圖書館可借）","亲子共读书单（图书馆可借）","Family reading list (library)")}</summary>
  <ul><li>P1-2：${L("圖畫故事書、兒歌繪本、動物圖鑑","图画故事书、儿歌绘本、动物图鉴","Picture stories, rhyme books, animal guides")}</li>
  <li>P3-4：${L("兒童小說、科學漫畫、香港歷史圖書","儿童小说、科学漫画、香港历史图书","Children's novels, science comics, Hong Kong history")}</li>
  <li>P5-6：${L("少年小說、人物傳記、專題百科","少年小说、人物传记、专题百科","Young novels, biographies, topic encyclopedias")}</li></ul>
  <p><a href="https://www.hkpl.gov.hk/tc/index.html" target="_blank" rel="noopener noreferrer">香港公共圖書館 ↗</a>
  ${L("（免費借閱，唔使買書；家長陪同揀啱程度）","（免费借阅，不用买书；家长陪同选合适程度）","(free borrowing; choose together)")}</p></details>

 <details class="q"><summary>🌱 ${L("K3升小一配套專區","K3升小一配套专区","K3 to P1 transition")}</summary>
  <h4>${L("銜接學習（中英數基礎）","衔接学习（中英数基础）","Bridging basics")}</h4>
  <ul><li>📖 ${L("中文：認讀自己名字、常用字，聽故事講一句","中文：认读自己名字、常用字，听故事讲一句","Chinese: own name, common words, retell a story")}</li>
  <li>🔤 English: ${L("字母聲音、顏色數字、打招呼","字母声音、颜色数字、打招呼","letter sounds, colours, numbers, greetings")}</li>
  <li>🔢 ${L("數學：數到20、比較多少、形狀顏色分類","数学：数到20、比较多少、形状颜色分类","Maths: count to 20, compare, sort shapes")}</li></ul>
  <div class="row"><button class="secondary go17" data-v="curriculum">🧭 ${L("P1課程矩陣","P1课程矩阵","P1 matrix")}</button>
  <button class="secondary go17" data-v="plan">🃏 ${L("溫習卡","温习卡","Flashcards")}</button>
  <button class="secondary go17" data-v="games">🎮 ${L("小遊戲","小游戏","Games")}</button>
  <button class="secondary go17" data-v="transition">🌱 ${L("銜接清單","衔接清单","Transition list")}</button></div>
  <h4>${L("開學適應清單（一步步）","开学适应清单（一步步）","School-ready checklist")}</h4>
  <ol>${["執書包：課本、文具、水樽、紙巾，前一晚執好","時間表：睇顏色認科目，家長陪睇","功課：回家先休息，再做功課，唔識舉手問","午膳：練習開飯盒、排隊、收拾","校車／放學：認清等候位置，唔跟陌生人走"]
   .map(x=>`<li><label><input type="checkbox" style="width:26px;height:26px"> ${x}</label></li>`).join("")}</ol>
  <h4>${L("小學科目介紹","小学科目介绍","Primary subjects")}</h4>
  <p>${SUBJECTS.map(x=>x.icon+" "+esc(x.name[lang])).join("・")}</p>
  <p class="feedback gentle">👨‍👩‍👧 ${L("家長陪伴卡：多讚努力、早睡早起、預告新環境；唔好同人比較，唔販賣焦慮。SEN過渡：提前參觀校園、用視覺時間表預告一日流程、帶熟悉小物、情緒唔好時先陪伴安定再講道理。",
   "家长陪伴卡：多赞努力、早睡早起、预告新环境；不与人比较。SEN过渡：提前参观校园、用视觉时间表预告流程、带熟悉小物、先陪伴安定。",
   "Parent card: praise effort, sleep early, preview the new school. SEN transition: visit ahead, visual timetable, familiar item, calm first.")}</p>
  <h4>${L("暑期輕鬆溫習計劃（唔催迫）","暑期轻松温习计划（不催迫）","Gentle summer plan")}</h4>
  <p>${L("每星期3日、每次15分鐘：聽故事、玩數數遊戲、畫畫寫名字；其餘時間玩同休息。唔排名、唔催迫，開心迎接小一。",
   "每星期3日、每次15分钟：听故事、玩数数游戏、画画写名字；其余时间玩和休息。不排名、不催迫。",
   "3 days a week, 15 minutes: stories, counting games, drawing. Play and rest matter too.")}</p></details>

 <details class="q"><summary>🤖 AI／📷 相機／✏️ Apple Pencil 學習</summary>
  <h4>AI 陪溫</h4>
  <p>${L("BYOK 最多5個 Key，只存裝置，傳送前預覽，唔傳姓名學校；冇 Key 本機改卷同筆記照用。","BYOK 最多5个 Key，只存设备，传送前预览，不传姓名学校；无 Key 本机功能照用。","BYOK up to 5 keys, device-only, preview before sending, never send name/school; local features work without a key.")}</p>
  <div class="row"><input id="aiAsk17" placeholder="${L("問一條溫習問題","问一条温习问题","Ask a study question")}" style="flex:1;min-height:56px">
  <button class="secondary" id="aiAskGo17">${L("本機搵筆記答","本机找笔记答","Find note answer")}</button>
  <button class="secondary go17" data-v="ai">🤖 AI ${L("改卷／陪溫","改卷／陪温","Marking / tutor")}</button></div>
  <div id="aiAskOut17" aria-live="polite"></div>
  <h4>📷 ${L("相機影功課／實物詞彙","相机影功课／实物词汇","Camera homework / objects")}</h4>
  <p>${L("相片只喺裝置預覽，唔自動上傳；要傳 AI 先經家長確認同預覽。","相片只在设备预览，不自动上传；传 AI 先经家长确认和预览。","Photos preview on device only, never auto-uploaded; parent confirms before any AI send.")}</p>
  <input type="file" accept="image/*" capture="environment" id="cam17" aria-label="camera">
  <div id="camOut17"></div>
  <h4>✏️ Apple Pencil／${L("手指筆順描寫","手指笔顺描写","finger tracing")}</h4>
  <p>${L("手指一樣做到，唔鎖功能；壓感視乎瀏覽器支援，如實標示未真機驗。","手指一样做到，不锁功能；压感视乎浏览器支援，未真机验。","Finger works too; pressure depends on browser, not yet device-verified.")}</p>
  <div class="row"><label>${L("描寫字","描写字","Character")}<input id="traceChar17" value="學" maxlength="2" style="width:80px;min-height:56px;font-size:1.4rem"></label>
  <button class="secondary" id="traceClear17">${t("clear")}</button></div>
  <canvas id="trace17" width="320" height="320" style="border:3px solid var(--accent,#0f766e);border-radius:14px;touch-action:none;max-width:100%;background:var(--card,#fff)" aria-label="tracing canvas"></canvas>
 </details>

 <details class="q"><summary>✍️ ${L("默書包（11科×P1-P6範疇）","默书包（11科×P1-P6范畴）","Dictation packs")}</summary>
  <div class="row"><label>${L("科目","科目","Subject")}<select id="dpSub17">
   ${SUBJECTS.map(s=>`<option value="${s.id}">${s.icon} ${esc(s.name[lang])}</option>`).join("")}</select></label>
  <label>${t("grade")}<select id="dpGrade17">${[1,2,3,4,5,6].map(g=>
   `<option value="${g}" ${g===grade?"selected":""}>P${g}</option>`).join("")}</select></label>
  <button class="secondary" id="dpGo17">${L("生成默書包","生成默书包","Make pack")}</button></div>
  <div id="dpOut17"></div>
  <div class="row"><button class="secondary go17" data-v="dict">✍️ ${t("dict")}</button>
  <button class="secondary" id="dpPrint17">🖨️ ${L("家長教師清單列印","家长教师清单打印","Print checklist")}</button></div>
  <p>${L("朗讀慢速逐句重播、遮字／描寫／Pencil手寫、逐字改默書、錯字入錯題本1/3/7日重溫、徽章只升唔跌——喺默書工具完成。","朗读慢速逐句重播、遮字／描写／Pencil手写、逐字改默书、错字入错题本1/3/7日重温——在默书工具完成。","Slow replay, cover/trace/handwrite, per-character marking and 1/3/7 review are in the dictation tool.")}</p>
 </details>
 <details class="q"><summary>🖌️ ${L("筆順練習（P1-P6常用字）","笔顺练习（P1-P6常用字）","Stroke order practice")}</summary>
  <p>${L("繁體香港字形、原創示意動畫，唔照搬教育局動畫、唔聲稱官方；筆順唔啱溫和提示唔扣分。默書前先練筆順，錯字入錯題本1/3/7日重溫。",
   "繁体香港字形、原创示意动画，不照搬教育局动画、不声称官方；笔顺不对温和提示不扣分。",
   "Original stroke schematics, not official animations; gentle hints, no deduction.")}</p>
  <div class="row" id="strokeBtns17"></div>
  <canvas id="stroke17" width="320" height="320" style="border:3px solid var(--accent,#0f766e);border-radius:14px;max-width:100%;background:var(--card,#fff)" aria-label="stroke order canvas"></canvas>
  <p id="strokeInfo17" aria-live="polite"></p>
  <div class="row"><button class="secondary" id="strokePlay17">▶️ ${L("逐筆示範","逐笔示范","Play strokes")}</button>
  <button class="secondary go17" data-v="dict">✍️ ${L("默書前練筆順→默書","默书前练笔顺→默书","Then dictation")}</button></div>
  <p>🔤 English: A (left slant, right slant, crossbar)・B (stem, top curve, bottom curve)・E (stem, top, middle, bottom)</p>
  <p><a href="https://matthewksc1219.github.io/character-island-hk/" target="_blank" rel="noopener noreferrer">🏝️ 《字島大冒險》${L("筆順試玩（協同連結模式）","笔顺试玩（协同链接模式）","stroke-order companion")} ↗</a></p>
 </details>
 <details class="q"><summary>🏅 ${L("學習徽章牆（只升唔跌）","学习徽章墙（只升不跌）","Badge wall")}</summary>
  <div class="grid">${badges.map(b=>`<div class="card"><h3>${b[2]?b[0]:"⬜"} ${esc(b[1])}</h3>
   <p>${b[2]?"✅":"🌱 "+L("慢慢嚟","慢慢来","On the way")}</p></div>`).join("")}</div></details>

 <details class="q"><summary>🧭 ${L("跨科主題冒險（食物／交通／節日）","跨科主题冒险（食物／交通／节日）","Theme adventures")}</summary>
  ${QUESTS17B.map(q=>`<div class="q"><h4>${q.icon} ${esc(q.title)}</h4>
   ${q.tasks.map(x=>`<p><label><input type="checkbox" style="width:26px;height:26px"> ${esc(x)}</label></p>`).join("")}</div>`).join("")}</details>

 <details class="q"><summary>👨‍👩‍👧 ${L("家長陪溫指南＋教師包＋列印包","家长陪温指南＋教师包＋打印包","Parent / teacher / print")}</summary>
  <p>${L("陪溫一分鐘：先問孩子今日學到甚麼，揀一格範疇睇筆記，做一題，讚具體努力。SEN 情緒講法：「慢慢嚟，我陪你；攰就休息，唔使一次做晒。」",
   "陪温一分钟：先问孩子今天学到什么，选一格范畴看笔记，做一题，赞具体努力。SEN 情绪说法：「慢慢来，我陪你；累就休息，不用一次做完。」",
   "One-minute陪温: ask what they learned, pick one strand cell, do one question, praise effort. Say: take your time, I am with you.")}</p>
  <div class="row"><button class="secondary go17" data-v="parent">👨‍👩‍👧 ${t("parent")}</button>
  <button class="secondary go17" data-v="classcode">🧑‍🏫 ${L("教師課堂包","教师课堂包","Teacher pack")}</button>
  <button class="secondary go17" data-v="curriculum">🖨️ ${L("按範疇列印（課程對照）","按范畴打印（课程对照）","Print by strand")}</button>
  <button class="secondary go17" data-v="settings">📦 ${L("離線包狀態","离线包状态","Offline status")}</button>
  <button class="secondary go17" data-v="transition">🌱 ${L("升小升中銜接","升小升中衔接","Transition")}</button>
  <button class="secondary go17" data-v="coop">🤝 ${L("親子共學","亲子共学","Co-learning")}</button></div></details>`;
}
function bindBoost17(m){
 const $q=s=>m.querySelector(s);
 const da=$q("#dailyAns17");if(da)da.onclick=()=>{
  $q("#dailyAnsOut17").hidden=false;addStar(1)};
 m.querySelectorAll(".go17").forEach(b=>b.onclick=()=>{view=b.dataset.v;render()});
 const cm=$q("#cmGo17");
 if(cm)cm.onclick=()=>{
  const subId=$q("#cmSub17").value,g=+$q("#cmGrade17").value;
  const s=sub(subId);
  $q("#cmOut17").innerHTML=`<div class="q"><h4>${s.icon} ${esc(s.name[lang])} P${g}</h4>`+
   STRANDS17[subId].map(st=>`<p><b>${esc(st)}</b> → ${
    cellNotes17(window.__notesAll17(),subId,g,st).map(n=>esc(n.title)).join("、")||"⬜"}</p>`).join("")+"</div>"};
 const cards=[["公式卡","正方形面積 = 邊長 × 邊長；長方形面積 = 長 × 闊；三角形面積 = 底 × 高 ÷ 2"],
  ["詞彙卡","量詞：本（書）、張（紙）、隻（動物）、條（魚）"],
  ["地圖卡","香港十八區：港島、九龍、新界三大區域；睇地圖先搵方向同比例尺"]];
 const co=$q("#cardOut17");
 if(co)co.innerHTML=cards.map(c=>`<div class="q"><h4>${esc(c[0])}</h4><p>${esc(c[1])}</p></div>`).join("");
 const cp=$q("#cardPrint17");if(cp)cp.onclick=()=>{
  $("#printArea").innerHTML="<h1>"+L("詞彙／公式／地圖卡","词汇／公式／地图卡","Cards")+"</h1>"+
   cards.map(c=>`<h2>${esc(c[0])}</h2><p style="font-size:1.4rem">${esc(c[1])}</p>`).join("");
  window.print()};
 const cr=$q("#cardRead17");if(cr)cr.onclick=()=>
  speakQueue(cards.map(c=>c[0]+"。"+c[1]),"zh-HK");
 m.querySelectorAll(".lisPlay17").forEach(b=>b.onclick=()=>{
  const x=LISTEN17[+b.dataset.i];speakQueue(x.sentences,x.voice,{rate:0.7})});
 m.querySelectorAll(".lisTxt17").forEach(b=>b.onclick=()=>{
  const el=m.querySelector("#lisTxt17-"+b.dataset.i);el.hidden=!el.hidden});
 m.querySelectorAll(".lisOpt17").forEach(b=>b.onclick=()=>{
  const x=LISTEN17[+b.dataset.i],fb=m.querySelector("#lisFb17-"+b.dataset.i);
  if(b.dataset.v===x.answer){fb.innerHTML=`<div class="feedback">⭐ ${t("correct")}</div>`;addStar(1)}
  else fb.innerHTML=`<div class="feedback gentle">${t("tryagain")}</div>`});
 m.querySelectorAll(".hlSent17").forEach(b=>b.onclick=()=>{
  m.querySelectorAll(".hlSent17").forEach(x=>x.style.background="");
  b.style.background="#fde68a";
  speakQueue([ESSAY17.sentences[+b.dataset.i][0]],"zh-HK")});

 const ask=$q("#aiAskGo17");if(ask)ask.onclick=()=>{
  const q=($q("#aiAsk17").value||"").trim();const out=$q("#aiAskOut17");
  if(!q){out.innerHTML="<p>"+L("先打一條問題。","先打一条问题。","Type a question first.")+"</p>";return}
  const hits=[];
  SUBJECTS.forEach(s2=>{(NOTES[s2.id]||[]).forEach(n=>{
   if((n[1]+n[2]).includes(q)||q.split("").some(ch=>ch.trim()&&(n[1]+n[2]).includes(ch)&&q.length<=6))
    hits.push(s2.icon+" "+n[1]+"："+n[2])})});
  out.innerHTML=hits.length?hits.slice(0,3).map(h=>`<p class="feedback gentle">📒 ${esc(h)}</p>`).join("")
   :"<p>"+L("本機筆記搵唔到直接答案，可以去 AI 陪溫（傳送前預覽）。","本机笔记找不到直接答案，可去 AI 陪温（传送前预览）。","No direct local note; try AI tutor with preview.")+"</p>"};
 const cam=$q("#cam17");if(cam)cam.onchange=()=>{
  const f=cam.files&&cam.files[0];const out=$q("#camOut17");
  if(!f)return;const url=URL.createObjectURL(f);
  out.innerHTML=`<p>📷 ${esc(f.name)}（${L("只喺裝置預覽，未上傳","只在设备预览，未上传","device preview only, not uploaded")}）</p>
   <img src="${url}" alt="" style="max-width:100%;border-radius:14px">
   <p><label><input type="checkbox" id="camOk17" style="width:26px;height:26px"> ${L("家長確認：可以去 AI 頁預覽傳送","家长确认：可去 AI 页预览传送","Parent confirms: go to AI page to preview")}</label></p>
   <button class="secondary" id="camAi17" disabled>🤖 AI</button>`;
  out.querySelector("#camOk17").onchange=e=>{
   out.querySelector("#camAi17").disabled=!e.target.checked};
  out.querySelector("#camAi17").onclick=()=>{view="ai";render()}};
 const cv=$q("#trace17");
 if(cv){const ctx=cv.getContext("2d");let drawing=false;
  const drawGuide=()=>{ctx.clearRect(0,0,320,320);
   ctx.strokeStyle="#cbd5e1";ctx.setLineDash([6,6]);
   ctx.beginPath();ctx.moveTo(160,0);ctx.lineTo(160,320);
   ctx.moveTo(0,160);ctx.lineTo(320,160);ctx.stroke();ctx.setLineDash([]);
   ctx.font="220px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
   ctx.fillStyle="rgba(15,118,110,.18)";
   ctx.fillText(($q("#traceChar17").value||"學").slice(0,1),160,168)};
  drawGuide();
  const pos=e=>{const r=cv.getBoundingClientRect();
   return[(e.clientX-r.left)*320/r.width,(e.clientY-r.top)*320/r.height]};
  cv.addEventListener("pointerdown",e=>{drawing=true;cv.setPointerCapture(e.pointerId);
   const[x,y]=pos(e);ctx.beginPath();ctx.moveTo(x,y)});
  cv.addEventListener("pointermove",e=>{if(!drawing)return;
   const[x,y]=pos(e);ctx.strokeStyle="#0f766e";
   ctx.lineWidth=e.pressure?2+e.pressure*6:4;ctx.lineCap="round";
   ctx.lineTo(x,y);ctx.stroke()});
  cv.addEventListener("pointerup",()=>drawing=false);
  const tc=$q("#traceClear17");if(tc)tc.onclick=drawGuide;
  const tch=$q("#traceChar17");if(tch)tch.oninput=drawGuide}
 const dp=$q("#dpGo17");
 const dpMake=()=>{
  const subId=$q("#dpSub17").value,g=+$q("#dpGrade17").value;
  const notes=window.__notesAll17();
  const items=[];
  STRANDS17[subId].forEach(st=>{
   cellNotes17(notes,subId,g,st).forEach(n=>items.push({st,title:n.title,ans:n.selfA}))});
  $q("#dpOut17").innerHTML=items.length?
   items.map(x=>`<p>✍️ <b>${esc(x.st)}</b>・${esc(x.title)}：${esc(x.ans)}</p>`).join("")
   :"<p>⬜</p>";
  return items};
 if(dp)dp.onclick=dpMake;
 const dpp=$q("#dpPrint17");if(dpp)dpp.onclick=()=>{
  const items=dpMake();
  $("#printArea").innerHTML="<h1>✍️ "+L("默書清單","默书清单","Dictation checklist")+"</h1>"+
   items.map(x=>`<p style="font-size:1.3rem">☐ ${esc(x.st)}・${esc(x.title)}：${esc(x.ans)}</p>`).join("");
  window.print()};

 const STROKES17={
  "人":{grade:"P1",jyut:"jan4",word:"人口",strokes:["撇","捺"],lines:[[[160,40],[70,280]],[[160,120],[260,280]]]},
  "大":{grade:"P1",jyut:"daai6",word:"大小",strokes:["橫","撇","捺"],lines:[[[50,140],[270,140]],[[160,40],[70,280]],[[160,140],[260,280]]]},
  "天":{grade:"P1",jyut:"tin1",word:"天氣",strokes:["橫","橫","撇","捺"],lines:[[[70,80],[250,80]],[[50,150],[270,150]],[[160,80],[70,280]],[[160,150],[260,280]]]},
  "山":{grade:"P1",jyut:"saan1",word:"山水",strokes:["豎","豎折","豎"],lines:[[[160,50],[160,240]],[[80,110],[80,250],[250,250]],[[250,110],[250,250]]]},
  "日":{grade:"P1",jyut:"jat6",word:"日月",strokes:["豎","橫折","橫","橫"],lines:[[[90,60],[90,260]],[[90,60],[240,60],[240,260]],[[90,160],[240,160]],[[90,260],[240,260]]]},
  "木":{grade:"P1",jyut:"muk6",word:"木頭",strokes:["橫","豎","撇","捺"],lines:[[[50,120],[270,120]],[[160,40],[160,280]],[[160,150],[70,260]],[[160,150],[260,260]]]},
  "水":{grade:"P2",jyut:"seoi2",word:"飲水",strokes:["豎鉤","橫撇","撇","捺"],lines:[[[160,40],[160,260],[130,240]],[[160,90],[90,150]],[[90,180],[60,260]],[[190,150],[260,260]]]},
  "月":{grade:"P2",jyut:"jyut6",word:"月亮",strokes:["撇","橫折鉤","橫","橫"],lines:[[[120,50],[80,260]],[[120,60],[240,60],[240,250],[210,230]],[[100,130],[240,130]],[[90,200],[240,200]]]}};
 let curStroke17="人";
 const sb=$q("#strokeBtns17");
 if(sb){sb.innerHTML=Object.keys(STROKES17).map(ch=>
  `<button class="secondary strokePick17" data-ch="${ch}" style="font-size:1.4rem">${ch}</button>`).join("");
  const cv2=$q("#stroke17"),ctx2=cv2.getContext("2d");
  const drawStroke=(upto)=>{
   const d=STROKES17[curStroke17];ctx2.clearRect(0,0,320,320);
   ctx2.font="240px sans-serif";ctx2.textAlign="center";ctx2.textBaseline="middle";
   ctx2.fillStyle="rgba(15,118,110,.15)";ctx2.fillText(curStroke17,160,168);
   ctx2.strokeStyle="#0f766e";ctx2.lineWidth=10;ctx2.lineCap="round";ctx2.lineJoin="round";
   d.lines.slice(0,upto).forEach(line=>{ctx2.beginPath();
    line.forEach((pt,i)=>i?ctx2.lineTo(pt[0],pt[1]):ctx2.moveTo(pt[0],pt[1]));ctx2.stroke()});
   $q("#strokeInfo17").textContent=curStroke17+"（"+d.grade+"・"+d.jyut+"・"+d.word+"）"+
    L("筆順：","笔顺：","Strokes: ")+d.strokes.join(" → ")};
  sb.querySelectorAll(".strokePick17").forEach(b=>b.onclick=()=>{
   curStroke17=b.dataset.ch;drawStroke(0)});
  drawStroke(0);
  const sp=$q("#strokePlay17");if(sp)sp.onclick=()=>{
   const d=STROKES17[curStroke17];let i=0;drawStroke(0);
   const iv=setInterval(()=>{i++;drawStroke(i);
    if(i>=d.lines.length){clearInterval(iv);addStar(1)}},700)}}
 m.querySelectorAll(".chartOpt17").forEach(b=>b.onclick=()=>{
  const q=CHART17.qs[+b.dataset.i],fb=m.querySelector("#chartFb17-"+b.dataset.i);
  if(b.dataset.v===q.answer){fb.innerHTML=`<div class="feedback">⭐ ${t("correct")}</div>`;addStar(1)}
  else fb.innerHTML=`<div class="feedback gentle">${t("tryagain")} 💡 ${L("再數一次棒形高度。","再数一次棒形高度。","Count the bars again.")}</div>`});
}
const _render17b=render;
render=function(){
 if(view==="boost"){
  _render17b(); /* ensures data17 loaded via NEED17? boost handled below */
  const m=$("#main");
  if(typeof NOTES17==="undefined"){m.innerHTML=`<p class="feedback gentle">⏳ ${t("loadingData")}</p>`;
   setTimeout(()=>{if(view==="boost")render()},400);return}
  renderHead();m.innerHTML=boostHTML();bindBoost17(m);
  if(typeof injectSEN==="function")injectSEN();
  addNav17b();m.focus({preventScroll:true});window.scrollTo(0,0);return;
 }
 _render17b();addNav17b();
 if(view==="home"&&!document.getElementById("v17bHome")){
  const m=$("#main");const sec=document.createElement("section");sec.id="v17bHome";
  sec.innerHTML=`<div class="grid"><button class="card" id="goBoost17">
   <h3>🚀 ${L("加強資源中心","加强资源中心","Booster Centre")}</h3>
   <p>${L("概念圖・聆聽・範文・圖表・每日一題","概念图・聆听・范文・图表・每日一题","Maps, listening, essays, charts, daily question")}</p></button></div>`;
  m.appendChild(sec);
  sec.querySelector("#goBoost17").onclick=()=>{view="boost";render()};
 }
};
function addNav17b(){
 const nav=$("#mainNav");if(!nav)return;
 if(!nav.querySelector('[data-view="boost"]')){
  const b=document.createElement("button");b.dataset.view="boost";
  b.textContent="🚀 "+L("加強資源","加强资源","Boosters");
  if(view==="boost")b.setAttribute("aria-current","page");
  b.onclick=()=>{view="boost";render()};nav.appendChild(b)}
}
const _nav17b=$("#mainNav");
if(_nav17b)new MutationObserver(()=>addNav17b()).observe(_nav17b,{childList:true});
const _p17b=new URLSearchParams(location.search);
if(_p17b.get("view")==="boost")view="boost";
if(!document.getElementById("backTop17")){
 const bt=document.createElement("button");bt.id="backTop17";bt.textContent="⬆️";
 bt.setAttribute("aria-label",L("返回頂部","返回顶部","Back to top"));
 bt.onclick=()=>window.scrollTo({top:0,behavior:"smooth"});
 document.body.appendChild(bt)}
render();
})();

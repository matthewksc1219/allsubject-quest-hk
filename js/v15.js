/* v1.5.0 practical-depth batch: pure logic + original content (Node-testable).
   Reading comprehension, math step solver, science labs, writing studio,
   co-op play, backup QR migration, term print pack, phonetic search. */

/* ---- 2. Reading comprehension: original passages, graded ---- */
const READING15=[
{id:"rc1",lang:"chi",band:"P1-2",title:"小貓找朋友",paras:["小貓咪咪住在公園旁邊。每天早上，牠都會去大樹下看小鳥唱歌。","有一天，小鳥飛走了。咪咪有點不開心，坐在樹下等。","下午，小鳥帶著兩隻新朋友回來。咪咪笑了，牠多了新朋友。"],
 vocab:[["咪咪","小貓的名字"],["不開心","心情不好"],["新朋友","剛認識的朋友"]],
 qs:[{q:"小貓每天早上做甚麼？",options:["去大樹下看小鳥唱歌","去學校上課","去游泳"],answer:"去大樹下看小鳥唱歌",hints:["看第一段。","牠去大樹下。","牠看小鳥唱歌。"]},
     {q:"最後咪咪為甚麼笑了？",options:["小鳥帶了新朋友回來","牠吃了很多魚","牠睡了一覺"],answer:"小鳥帶了新朋友回來",hints:["看最後一段。","小鳥回來了，還帶了誰？","牠多了新朋友。"]}]},
{id:"rc2",lang:"chi",band:"P1-2",title:"下雨天",paras:["早上天色很暗，不久便下起雨來。小明忘記帶雨傘，站在學校門口等。","老師看見了，借了一把雨傘給小明，還提醒他走路要小心。","小明回到家，把雨傘晾乾，決定明天要還給老師，並說一聲謝謝。"],
 vocab:[["天色很暗","天空黑黑的"],["晾乾","掛起來讓它乾"],["提醒","叫人記住"]],
 qs:[{q:"小明為甚麼站在學校門口？",options:["忘記帶雨傘","等朋友玩","不想回家"],answer:"忘記帶雨傘",hints:["看第一段。","下雨了，他少了甚麼？","他忘記帶雨傘。"]},
     {q:"小明明天想做甚麼？",options:["還雨傘給老師並道謝","再借一把雨傘","去公園玩"],answer:"還雨傘給老師並道謝",hints:["看最後一段。","他把雨傘晾乾了。","還給老師，說謝謝。"]}]},
{id:"rc3",lang:"chi",band:"P3-4",title:"圖書館的新規矩",paras:["學校圖書館最近推出新安排：同學借書時要在登記表寫上日期，還書時把書放回正確的書架。","起初，有些同學覺得麻煩。管理員陳老師解釋，登記可以知道書去了哪裏，放回原位方便其他人找到。","一個月後，大家發現找書快了很多。原來小小的規矩，可以幫到所有人。"],
 vocab:[["登記","把資料寫下來"],["原位","本來的位置"],["方便","容易、省時間"]],
 qs:[{q:"新安排要求同學做哪兩件事？",options:["登記日期和把書放回正確書架","每天借一本書","在圖書館做功課"],answer:"登記日期和把書放回正確書架",hints:["看第一段。","借書時做一件事，還書時做一件事。","登記日期，放回正確書架。"]},
     {q:"這篇短文主要想告訴我們甚麼？",options:["小規矩可以幫到所有人","圖書館有很多書","陳老師很嚴格"],answer:"小規矩可以幫到所有人",hints:["看最後一段。","一個月後有甚麼改變？","找書快了，規矩幫到大家。"]}]},
{id:"rc4",lang:"chi",band:"P3-4",title:"種子發芽了",paras:["小芬在花盆裏種了幾粒綠豆，每天澆一點水，放在窗邊曬太陽。","三天後，泥土裂開一條小縫，嫩芽慢慢伸出來。小芬興奮地量度，嫩芽有兩厘米高。","一星期後，嫩芽長出兩片葉子。小芬明白，植物生長需要水、陽光和耐性。"],
 vocab:[["澆水","給植物加水"],["嫩芽","剛長出的小芽"],["耐性","慢慢等，不心急"]],
 qs:[{q:"小芬每天為綠豆做甚麼？",options:["澆一點水","施肥很多","搬去陰暗處"],answer:"澆一點水",hints:["看第一段。","她每天做一件事。","澆一點水，曬太陽。"]},
     {q:"小芬最後明白了甚麼？",options:["植物生長需要水、陽光和耐性","綠豆很好吃","花盆要很大"],answer:"植物生長需要水、陽光和耐性",hints:["看最後一句。","她列了三樣東西。","水、陽光和耐性。"]}]},
{id:"rc5",lang:"chi",band:"P5-6",title:"社區回收日",paras:["屋邨每月舉行一次回收日，居民把廢紙、膠樽和鋁罐分類帶來。義工會檢查分類是否正確，再送往回收商。","起初參與的人不多。後來，管理處在通告加入圖示，學校又派學生做小小宣傳員，參與人數逐漸增加。","主辦的張姑娘說，回收的價值不只在賣出多少錢，更在於讓大家養成減少浪費的習慣。"],
 vocab:[["分類","按種類分開"],["義工","自願幫忙的人"],["習慣","經常做的事"]],
 qs:[{q:"參與人數增加的兩個原因是甚麼？",options:["通告加圖示和學生宣傳","回收價錢上升","天氣變好"],answer:"通告加圖示和學生宣傳",hints:["看第二段。","管理處做了一件事，學校做了一件事。","圖示通告加小小宣傳員。"]},
     {q:"張姑娘認為回收最重要的價值是甚麼？",options:["養成減少浪費的習慣","賺很多錢","令屋邨出名"],answer:"養成減少浪費的習慣",hints:["看最後一段。","她說不只在賣出多少錢。","更在於養成好習慣。"]}]},
{id:"rc6",lang:"chi",band:"P5-6",title:"橋的啟示",paras:["工程師設計橋樑時，要計算車輛的重量、風力和河水的沖擊。任何一個數字算錯，都可能影響安全。","因此，圖則要經過多人覆核，施工時也要不斷量度。看似重複的檢查，其實是守護生命的步驟。","這給我們啟示：做事認真檢查，不是浪費時間，而是對自己和別人負責。"],
 vocab:[["覆核","再檢查一次"],["沖擊","用力撞擊"],["負責","承擔責任"]],
 qs:[{q:"工程師設計橋樑要計算甚麼？",options:["車輛重量、風力和河水沖擊","橋的顏色","橋的名字"],answer:"車輛重量、風力和河水沖擊",hints:["看第一段。","列了三樣。","重量、風力、沖擊。"]},
     {q:"作者認為認真檢查是甚麼？",options:["對自己和別人負責","浪費時間","給別人看的"],answer:"對自己和別人負責",hints:["看最後一段。","不是浪費時間，而是甚麼？","是負責的表現。"]}]},
{id:"re1",lang:"eng",band:"P1-2",title:"Sam and the Kite",paras:["Sam has a red kite. On Sunday, he goes to the park with his sister.","The wind is strong. The kite flies high in the sky.","Sam smiles. He says, \"Look! My kite can fly like a bird.\""],
 vocab:[["kite","風箏"],["strong","強勁的"],["sky","天空"]],
 qs:[{q:"What colour is Sam's kite?",options:["Red","Blue","Green"],answer:"Red",hints:["Look at paragraph 1.","It is a warm colour.","It is red."]},
     {q:"Where does Sam fly his kite?",options:["In the park","At school","At home"],answer:"In the park",hints:["Look at paragraph 1.","He goes out on Sunday.","He goes to the park."]}]},
{id:"re2",lang:"eng",band:"P1-2",title:"A Helpful Girl",paras:["May sees an old lady at the bus stop. The lady has two heavy bags.","May helps her carry one bag. The lady says thank you with a big smile.","May feels happy. Helping others is a good thing."],
 vocab:[["heavy","重的"],["carry","拿、提"],["helpful","樂於助人的"]],
 qs:[{q:"What does May do?",options:["She helps carry a bag","She runs away","She buys a bag"],answer:"She helps carry a bag",hints:["Look at paragraph 2.","The bags are heavy.","She carries one bag."]},
     {q:"How does May feel at the end?",options:["Happy","Sad","Angry"],answer:"Happy",hints:["Look at the last paragraph.","Helping others feels good.","She feels happy."]}]},
{id:"re3",lang:"eng",band:"P3-4",title:"The School Garden",paras:["Class 4B looks after a small garden behind the school. They water the plants every morning.","In spring, they plant tomatoes and beans. Some students measure the plants and write down the numbers.","By summer, they pick fresh tomatoes. Everyone learns that plants need water, sunlight and time."],
 vocab:[["look after","照顧"],["measure","量度"],["fresh","新鮮的"]],
 qs:[{q:"When do the students water the plants?",options:["Every morning","Every night","Once a month"],answer:"Every morning",hints:["Look at paragraph 1.","It is at the start of the day.","Every morning."]},
     {q:"What do the students learn?",options:["Plants need water, sunlight and time","Tomatoes are red","Gardens are big"],answer:"Plants need water, sunlight and time",hints:["Look at the last sentence.","Three things are named.","Water, sunlight and time."]}]},
{id:"re4",lang:"eng",band:"P3-4",title:"Lost and Found",paras:["Tom cannot find his library book. He looks in his bag, under his desk and in his locker.","His friend Amy says, \"Let us ask at the lost and found box.\" The book is there, with Tom's name card inside.","Tom thanks Amy. Next time, he will put his books back in his bag at once."],
 vocab:[["locker","儲物櫃"],["lost and found","失物認領處"],["at once","立刻"]],
 qs:[{q:"Where is Tom's book?",options:["In the lost and found box","Under his desk","In his locker"],answer:"In the lost and found box",hints:["Look at paragraph 2.","Amy has an idea.","The book is in the box."]},
     {q:"What will Tom do next time?",options:["Put his books back at once","Buy a new book","Ask Amy again"],answer:"Put his books back at once",hints:["Look at the last sentence.","He learns a lesson.","Put books back at once."]}]},
{id:"re5",lang:"eng",band:"P5-6",title:"Saving Water at Home",paras:["Hong Kong families use a lot of water every day. Simple habits can save much of it, such as turning off the tap while brushing teeth.","Fixing a dripping tap is also important. One small drip can waste litres of water in a week.","Saving water protects our reservoirs and the environment. Everyone can start with one small habit today."],
 vocab:[["habit","習慣"],["dripping","滴水的"],["reservoir","水塘"]],
 qs:[{q:"Which habit saves water when brushing teeth?",options:["Turning off the tap","Using more toothpaste","Brushing faster"],answer:"Turning off the tap",hints:["Look at paragraph 1.","It is about the tap.","Turn off the tap."]},
     {q:"Why should we fix a dripping tap?",options:["One drip can waste litres of water","It looks ugly","It is noisy"],answer:"One drip can waste litres of water",hints:["Look at paragraph 2.","Small drips add up.","Litres can be wasted."]}]},
{id:"re6",lang:"eng",band:"P5-6",title:"The Night Market",paras:["Every weekend, a night market opens near the harbour. Stalls sell snacks, toys and handmade crafts.","Visitors enjoy the lights and music, but stall owners must keep the area clean and safe for everyone.","The market shows how a community can share a public space with care and respect."],
 vocab:[["stall","攤檔"],["handmade","手製的"],["community","社區"]],
 qs:[{q:"What can visitors buy at the market?",options:["Snacks, toys and crafts","Cars and houses","Books only"],answer:"Snacks, toys and crafts",hints:["Look at paragraph 1.","Three things are named.","Snacks, toys, crafts."]},
     {q:"What must stall owners do?",options:["Keep the area clean and safe","Sing songs","Close early"],answer:"Keep the area clean and safe",hints:["Look at paragraph 2.","Two words: clean and...","Clean and safe."]}]}
];

/* ---- 3. Math step solver: 12 word problems, 4 guided steps ---- */
function solveSteps(data,op,expr,check,err){
 return[{ask:"第一步：搵資料 — 題目俾咗邊啲重要數字？",options:data[0],answer:data[1],hint:"圈起題目入面嘅數字同單位。",errorType:"審題"},
 {ask:"第二步：揀運算 — 應該用邊種運算？",options:op[0],answer:op[1],hint:"諗下係合併、減少、重複加，定平均分。",errorType:"概念"},
 {ask:"第三步：列式計算 — 邊條式正確？",options:expr[0],answer:expr[1],hint:"用第一步嘅數字，配第二步嘅運算。",errorType:"步驟"},
 {ask:"第四步：檢查 — 答案合理嗎？",options:check[0],answer:check[1],hint:"用估算或逆運算檢查，留意單位。",errorType:err||"計算"}];}
const SOLVE15=[
{id:"s1",band:"P1-2",text:"小明有 8 粒糖，媽媽再俾 5 粒俾佢。佢而家有幾多粒糖？",
 steps:solveSteps([["8 粒和 5 粒","8 粒和 3 粒","5 粒和 2 粒"],"8 粒和 5 粒"],[["加法","減法","乘法"],"加法"],[["8 + 5 = 13","8 − 5 = 3","8 + 5 = 12"],"8 + 5 = 13"],[["13 粒，比 8 粒多，合理","3 粒，合理","130 粒，合理"],"13 粒，比 8 粒多，合理"])},
{id:"s2",band:"P1-2",text:"盒入面有 15 支鉛筆，拎走 6 支。盒入面仲有幾多支？",
 steps:solveSteps([["15 支和 6 支","15 支和 9 支","6 支和 3 支"],"15 支和 6 支"],[["加法","減法","除法"],"減法"],[["15 − 6 = 9","15 + 6 = 21","15 − 6 = 8"],"15 − 6 = 9"],[["9 支，比 15 支少，合理","21 支，合理","90 支，合理"],"9 支，比 15 支少，合理"])},
{id:"s3",band:"P1-2",text:"一排有 4 個座位，有 3 排。一共有幾多個座位？",
 steps:solveSteps([["每排 4 個、3 排","每排 3 個、4 排都啱但要跟題目","4 個和 3 個相加"],"每排 4 個、3 排"],[["加法","乘法","減法"],"乘法"],[["4 × 3 = 12","4 + 3 = 7","4 × 3 = 14"],"4 × 3 = 12"],[["12 個，4+4+4=12，合理","7 個，合理","120 個，合理"],"12 個，4+4+4=12，合理"])},
{id:"s4",band:"P3-4",text:"一本書有 96 頁，小芬每日睇 8 頁。幾多日睇完？",
 steps:solveSteps([["96 頁、每日 8 頁","96 頁、每日 6 頁","8 頁、每日 96 頁"],"96 頁、每日 8 頁"],[["乘法","除法","加法"],"除法"],[["96 ÷ 8 = 12","96 × 8 = 768","96 ÷ 8 = 14"],"96 ÷ 8 = 12"],[["12 日，12×8=96，合理","768 日，合理","2 日，合理"],"12 日，12×8=96，合理"])},
{id:"s5",band:"P3-4",text:"學校買咗 24 盒顏色筆，每盒 12 支。一共有幾多支？",
 steps:solveSteps([["24 盒、每盒 12 支","24 支、每盒 12 盒","24 盒、每盒 10 支"],"24 盒、每盒 12 支"],[["加法","乘法","除法"],"乘法"],[["24 × 12 = 288","24 + 12 = 36","24 × 12 = 278"],"24 × 12 = 288"],[["288 支，約 25×12=300，合理","36 支，合理","2880 支，合理"],"288 支，約 25×12=300，合理"])},
{id:"s6",band:"P3-4",text:"一條繩長 5 米，剪走 1 米 40 厘米。仲剩幾多？",
 steps:solveSteps([["5 米和 1 米 40 厘米","5 厘米和 140 米","5 米和 40 米"],"5 米和 1 米 40 厘米"],[["加法","減法（先統一單位）","乘法"],"減法（先統一單位）"],[["500 − 140 = 360 厘米，即 3 米 60 厘米","5 − 1.40 = 4.60 米","500 − 14 = 486 厘米"],"500 − 140 = 360 厘米，即 3 米 60 厘米"],[["3 米 60 厘米，比 5 米短，合理","4 米 60 厘米，合理","6 米，合理"],"3 米 60 厘米，比 5 米短，合理"],"單位格式")},
{id:"s7",band:"P3-4",text:"媽媽買咗 3 公斤蘋果，每公斤 18 元，俾咗 100 元。找返幾多錢？",
 steps:solveSteps([["3 公斤、每公斤 18 元、俾 100 元","3 元、每公斤 100 元","18 公斤、俾 3 元"],"3 公斤、每公斤 18 元、俾 100 元"],[["先乘後減","先加後乘","只用減法"],"先乘後減"],[["100 − 3×18 = 46 元","100 − 3 − 18 = 79 元","3×18 = 54 元就係找錢"],"100 − 3×18 = 46 元"],[["46 元，54+46=100，合理","79 元，合理","146 元，合理"],"46 元，54+46=100，合理"])},
{id:"s8",band:"P5-6",text:"一件衫原價 240 元，八折出售。售價係幾多？",
 steps:solveSteps([["原價 240 元、八折即 80%","原價 240 元、減 8 元","原價 80 元、八折"],"原價 240 元、八折即 80%"],[["乘法（240 × 80%）","減法（240 − 8）","除法（240 ÷ 8）"],"乘法（240 × 80%）"],[["240 × 0.8 = 192 元","240 − 8 = 232 元","240 × 0.8 = 182 元"],"240 × 0.8 = 192 元"],[["192 元，比原價低，合理","232 元，合理","300 元，合理"],"192 元，比原價低，合理"])},
{id:"s9",band:"P5-6",text:"長方形花園長 12 米、闊 7 米。面積係幾多平方米？",
 steps:solveSteps([["長 12 米、闊 7 米","長 12 厘米、闊 7 米","周界 12 米"],"長 12 米、闊 7 米"],[["乘法（長 × 闊）","加法（長 + 闊）","減法"],"乘法（長 × 闊）"],[["12 × 7 = 84 平方米","12 + 7 = 19 平方米","12 × 7 = 74 平方米"],"12 × 7 = 84 平方米"],[["84 平方米，單位啱，合理","84 米，單位啱","19 平方米，合理"],"84 平方米，單位啱，合理"],"單位格式")},
{id:"s10",band:"P5-6",text:"小巴每小時行 45 公里，行咗 2.5 小時。行咗幾多公里？",
 steps:solveSteps([["每小時 45 公里、2.5 小時","45 小時、2.5 公里","每小時 2.5 公里"],"每小時 45 公里、2.5 小時"],[["乘法（速度 × 時間）","除法","加法"],"乘法（速度 × 時間）"],[["45 × 2.5 = 112.5 公里","45 + 2.5 = 47.5 公里","45 × 2.5 = 102.5 公里"],"45 × 2.5 = 112.5 公里"],[["112.5 公里，約 45×2.5，合理","47.5 公里，合理","1125 公里，合理"],"112.5 公里，約 45×2.5，合理"])},
{id:"s11",band:"P5-6",text:"一班有 30 人，女生佔 40%。女生有幾多人？",
 steps:solveSteps([["全班 30 人、女生 40%","全班 40 人、女生 30%","女生 30 人"],"全班 30 人、女生 40%"],[["乘法（30 × 40%）","減法（40 − 30）","加法"],"乘法（30 × 40%）"],[["30 × 0.4 = 12 人","30 × 0.4 = 14 人","40 − 30 = 10 人"],"30 × 0.4 = 12 人"],[["12 人，少過一半，合理","20 人，合理","42 人，合理"],"12 人，少過一半，合理"])},
{id:"s12",band:"P5-6",text:"水箱有水 3/4 升，再加 1/2 升。一共有幾多升？",
 steps:solveSteps([["3/4 升和 1/2 升","3 升和 4 升","1/2 升減 3/4 升"],"3/4 升和 1/2 升"],[["分數加法（先通分）","分數乘法","直接分子加分子"],"分數加法（先通分）"],[["3/4 + 2/4 = 5/4，即 1 又 1/4 升","3/4 + 1/2 = 4/6 升","3/4 + 1/2 = 1 升"],"3/4 + 2/4 = 5/4，即 1 又 1/4 升"],[["1 又 1/4 升，比 1 升多啲，合理","4/6 升，合理","3 升，合理"],"1 又 1/4 升，比 1 升多啲，合理"],"概念")}
];

/* ---- 4. Science virtual labs (simulations, not real data) ---- */
const LABS15=[
{id:"plant",icon:"🌱",name:"植物生長實驗室",safety:"真植物要成人陪同澆水；唔好食實驗植物。",
 vars:[{k:"light",label:"陽光（小時/日）",min:0,max:12,def:6},{k:"water",label:"水（杯/週）",min:0,max:10,def:4}],
 note:"模擬結果，唔係真實驗數據；真植物受好多因素影響。"},
{id:"circuit",icon:"💡",name:"電路開關實驗室",safety:"只用電池做真實驗，唔好用家居插座；電線發熱要即停同告訴成人。",
 vars:[{k:"volt",label:"電池電壓（V）",min:1,max:9,def:3},{k:"resist",label:"燈泡電阻（Ω）",min:2,max:20,def:6}],
 note:"模擬用歐姆定律 I=V÷R，唔係量度真電路。"},
{id:"watercycle",icon:"🌧️",name:"水循環實驗室",safety:"觀察雨天要留在安全地方，唔好去河邊或水浸街道。",
 vars:[{k:"temp",label:"氣溫（°C）",min:5,max:40,def:28},{k:"sun",label:"陽光強度（0–10）",min:0,max:10,def:7}],
 note:"模擬蒸發同凝結趨勢，唔係天氣預報。"}];
function simulateLab(id,v){
 v=v||{};
 if(id==="plant"){const light=+v.light||0,water=+v.water||0;
  const score=Math.max(0,Math.round(100-Math.abs(light-7)*9-Math.abs(water-4)*11));
  return{value:score,unit:"生長指數（模擬）",
   observe:score>=75?"葉子翠綠，莖長得高。":score>=45?"植物有生長，但葉子有點黃。":"植物長得慢，要調整陽光或水。",
   conclusion:score>=75?"適量陽光同水，植物生長最好。":"太多或太少陽光／水，都會影響生長。"}}
 if(id==="circuit"){const volt=Math.max(0,+v.volt||0),resist=Math.max(1,+v.resist||1);
  const cur=Math.round(volt/resist*100)/100;
  return{value:cur,unit:"電流 A（模擬 I=V÷R）",
   observe:cur>=0.8?"燈泡好光，留意發熱。":cur>=0.3?"燈泡光度適中。":"燈泡好暗。",
   conclusion:"電壓越大或電阻越小，電流越大，燈泡越光。"}}
 if(id==="watercycle"){const temp=+v.temp||0,sun=+v.sun||0;
  const evap=Math.max(0,Math.min(100,Math.round((temp-5)*1.8+sun*5)));
  return{value:evap,unit:"蒸發指數（模擬）",
   observe:evap>=70?"水面蒸發快，雲容易形成，之後可能落雨。":evap>=40?"有蒸發，雲慢慢形成。":"蒸發慢，雲形成得慢。",
   conclusion:"氣溫越高、陽光越強，蒸發越快，水循環越活躍。"}}
 return null;}

/* ---- 5. Writing studio scaffolds + local check ---- */
const WRITING15={
 chi:{openers:["有一天，","記得有一次，","我最喜歡的是","在一個陽光燦爛的早上，"],
  connectors:["首先","然後","接著","最後","因為","所以","但是","例如"],
  paras:["開頭：交代時間、地點、人物","中段：寫發生甚麼事，加入感受","結尾：寫學到甚麼或感受"]},
 eng:{openers:["One day, ","I remember a time when ","My favourite thing is ","On a sunny morning, "],
  connectors:["First","Then","Next","Finally","because","so","but","for example"],
  paras:["Beginning: when, where and who","Middle: what happened and how you felt","Ending: what you learnt or felt"]}};
function checkWriting(text,langKey){
 const s=String(text||"").trim();const tips=[];
 const chars=[...s].length;
 const words=langKey==="eng"?(s?s.split(/\s+/).length:0):chars;
 const sentences=s?s.split(/[。！？.!?]+/).filter(x=>x.trim()).length:0;
 if(!s)tips.push(langKey==="eng"?"Write one sentence to start. You can use an opener.":"先寫一句開始，可以用開頭句庫。");
 if(s&&sentences<2)tips.push(langKey==="eng"?"Try adding one more sentence with a connector like \"Then\".":"試下用「然後」加多一句。");
 if(s&&!/[。！？.!?]$/.test(s))tips.push(langKey==="eng"?"Remember end punctuation: . ! or ?":"記得句末加標點：。！？");
 if(langKey==="eng"&&s&&!/^[A-Z]/.test(s))tips.push("Start the first sentence with a capital letter.");
 if(sentences>=3)tips.push(langKey==="eng"?"Good structure: beginning, middle and ending are forming.":"結構唔錯：開頭、中段、結尾慢慢成形。");
 return{chars,words,sentences,tips};}

/* ---- 6. Co-op play (same device, no versus, shared stars) ---- */
function coopNext(state){
 const s=Object.assign({turn:0,done:0,total:6,sharedStars:0},state||{});
 if(s.done>=s.total)return{...s,finished:true,player:null};
 return{...s,finished:false,player:s.turn%2};}
function coopAnswer(state,correct){
 const s=Object.assign({turn:0,done:0,total:6,sharedStars:0},state||{});
 if(s.done>=s.total)return{...s,finished:true};
 const done=s.done+(correct?1:0);
 return{turn:s.turn+1,done,total:s.total,sharedStars:s.sharedStars+(correct?1:0),finished:done>=s.total};}

/* ---- 7. Backup migration QR/file: strip keys + recordings ---- */
const BACKUP_STRIP15=/aiKey|apiKey|(^|_)key$|password|secret|token|recording|audioBlob/i;
function sanitizeBackupData(data){
 if(typeof data==="string"&&/^\s*[[{]/.test(data)){
  try{return JSON.stringify(sanitizeBackupData(JSON.parse(data)))}catch(e){return data}}
 if(Array.isArray(data))return data.map(sanitizeBackupData);
 if(data&&typeof data==="object"){
  const out={};
  for(const k in data){
   if(BACKUP_STRIP15.test(k))continue;
   out[k]=sanitizeBackupData(data[k]);
  }
  return out;
 }
 return data;}
function makeBackup15(storage,nowISO){
 const data={};
 for(const k in (storage||{}))if(k.startsWith("pq_"))data[k.slice(3)]=storage[k];
 return{app:"allsubject-quest-hk",kind:"backup",version:"1.5.0",
  exportedAt:nowISO||new Date().toISOString(),data:sanitizeBackupData(data)};}
function parseBackup15(text){
 let obj;try{obj=typeof text==="string"?JSON.parse(text):text}catch(e){return null}
 if(!obj||typeof obj!=="object")return null;
 if(obj.kind==="backup"&&obj.data&&typeof obj.data==="object")
  return{format:"v1.5",version:obj.version||"",data:sanitizeBackupData(obj.data)};
 /* old flat format: {pq_stars:"12",...} values may be JSON strings */
 const keys=Object.keys(obj).filter(k=>k.startsWith("pq_"));
 if(keys.length){const data={};
  for(const k of keys){let v=obj[k];try{v=JSON.parse(v)}catch(e){}
   data[k.slice(3)]=v}
  return{format:"legacy",version:"",data:sanitizeBackupData(data)}}
 return null;}
function backupPreview15(parsed){
 if(!parsed)return null;
 const keys=Object.keys(parsed.data);
 return{format:parsed.format,version:parsed.version||"舊版",count:keys.length,
  hasStars:"stars"in parsed.data,hasProfiles:"profiles"in parsed.data,
  keys:keys.slice(0,12)};}
const QR_ESSENTIAL15=["stars","check","plan","planDone","reviewBox","sen","ui13","grade","lang","mode","favs","gamesPlayed","wsStats","profiles","curProfile"];
function backupQRText15(storage){
 const full=makeBackup15(storage);
 const slim={};for(const k of QR_ESSENTIAL15)if(k in full.data)slim[k]=k==="reviewBox"&&Array.isArray(full.data[k])?full.data[k].slice(-30):full.data[k];
 const payload=JSON.stringify({app:full.app,kind:"backup",version:full.version,qr:true,data:slim});
 const b64=typeof Buffer!=="undefined"?Buffer.from(payload,"utf8").toString("base64")
  :btoa(unescape(encodeURIComponent(payload)));
 return"ASQ15:"+b64.replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");}
function parseBackupQR15(text){
 const s=String(text||"").trim();
 if(!s.startsWith("ASQ15:"))return parseBackup15(s);
 try{const b64=s.slice(6).replace(/-/g,"+").replace(/_/g,"/");
  const json=typeof Buffer!=="undefined"?Buffer.from(b64,"base64").toString("utf8")
   :decodeURIComponent(escape(atob(b64)));
  return parseBackup15(json)}catch(e){return null}}

/* ---- 8. Term print pack plan ---- */
const TERMS15=[{id:"term1",name:"第一學期（9–1月）"},{id:"term2",name:"第二學期（2–6月）"},
 {id:"exam",name:"考試溫習（全範圍）"},{id:"holiday",name:"假期輕鬆溫習"}];
function termPackPlan15(termId,grade,subjectIds){
 const term=TERMS15.find(x=>x.id===termId)||TERMS15[0];
 const subs=(subjectIds&&subjectIds.length?subjectIds:["chi","eng","math"]);
 return{term:term.name,grade:grade||3,
  sections:subs.flatMap(id=>[{kind:"notes",sub:id},{kind:"worksheet",sub:id},{kind:"flash",sub:id}]),
  note:"大字黑白友好；唔使一次過做晒，按自己步伐。"};}

/* ---- 9. Phonetic search index (verified common words only) ---- */
const PHON15=[
["學校","hok6 haau6","xuexiao","school"],["朋友","pang4 jau5","pengyou","friend"],
["老師","lou5 si1","laoshi","teacher"],["數學","sou3 hok6","shuxue","mathematics maths"],
["中文","zung1 man4","zhongwen","chinese"],["英文","jing1 man4","yingwen","english"],
["科學","fo1 hok6","kexue","science"],["人文","jan4 man4","renwen","humanities"],
["普通話","pou2 tung1 waa2","putonghua","mandarin"],["音樂","jam1 ngok6","yinyue","music"],
["視藝","si6 ngai6","shiyi","visual arts"],["體育","tai2 juk6","tiyu","physical education pe"],
["閱讀","jyut6 duk6","yuedu","reading"],["寫作","se2 zok3","xiezuo","writing"],
["實驗","sat6 jim6","shiyan","experiment"],["植物","zik6 mat6","zhiwu","plant"],
["電路","din6 lou6","dianlu","circuit"],["太陽","taai3 joeng4","taiyang","sun"],
["月亮","jyut6 loeng6","yueliang","moon"],["星星","sing1 sing1","xingxing","star"],
["圖書館","tou4 syu1 gun2","tushuguan","library"],["公園","gung1 jyun4","gongyuan","park"],
["家庭","gaa1 ting4","jiating","family"],["健康","gin6 hong1","jiankang","health"],
["環境","waan4 ging2","huanjing","environment"],["交通","gaau1 tung1","jiaotong","transport"],
["天氣","tin1 hei3","tianqi","weather"],["食物","sik6 mat6","shiwu","food"],
["動物","dung6 mat6","dongwu","animal"],["顏色","ngaan4 sik1","yanse","colour color"],
["數字","sou3 zi6","shuzi","number"],["時間","si4 gaan3","shijian","time"],
["默書","mak6 syu1","moshu","dictation"],["工作紙","gung1 zok3 zi2","gongzuozhi","worksheet"],
["筆記","bat1 gei3","biji","notes"],["遊戲","jau4 hei3","youxi","game"],
["溫習","wan1 zaap6","wenxi","revision study"],["考試","haau2 si3","kaoshi","exam"],
["水循環","seoi2 ceon4 waan4","shuixunhuan","water cycle"],["社區","se5 keoi1","shequ","community"]
].map(([word,jyutping,pinyin,en])=>({word,jyutping,pinyin,en}));
function normPhon15(s){return String(s||"").toLowerCase().replace(/[\s\-'’]/g,"")}
function searchPhonetic15(q,index){
 const needle=normPhon15(q);if(needle.length<2)return[];
 return(index||PHON15).filter(e=>
  normPhon15(e.jyutping).includes(needle)||normPhon15(e.jyutping.replace(/\d/g,"")).includes(needle)||
  normPhon15(e.pinyin).includes(needle)||normPhon15(e.en).includes(needle)||e.word.includes(String(q).trim()))
  .slice(0,12);}

/* ---- i18n v1.5 ---- */
const I18N6={
hant:{reading:"閱讀理解",solve:"數學解題台",lab:"科學實驗室",writing:"寫作小工坊",coop:"親子合作",
 readPara:"逐段朗讀",vocab:"詞彙提示",readQ:"理解問題",segRead:"分段讀（一次一段）",nextPara:"下一段",
 solveIntro:"逐步解題：搵資料→揀運算→列式→檢查，唔直接俾答案。",stepOf:"第 {a} 步／共 {b} 步",
 labIntro:"虛擬實驗室：調變量、觀察、寫結論。模擬結果唔係真數據。",observe:"觀察",conclusion:"結論鷹架",
 myConclusion:"我嘅結論（可自己寫）",runLab:"運行模擬",labSafety:"安全提示",
 writingIntro:"用開頭句庫同連接詞，一步步寫。本機檢查字數標點，唔上傳。",openers:"開頭句庫",
 connectors:"連接詞",paraGuide:"段落提示",checkWrite:"本機檢查",sendAIWrite:"連去 AI 改卷（預覽先傳）",
 coopIntro:"同裝置輪流答，合力完成，唔對戰唔排名，星星共享只升。",playerTurn:"輪到 {p} 答",
 player1:"玩家一（家長）",player2:"玩家二（小朋友）",coopDone:"合作完成！共享星星",
 backupQR:"備份遷移 QR",backupQRNote:"QR 只包進度設定，自動剔除 AI Key 同錄音；資料多時請用檔案備份。",
 makeQR:"生成備份 QR",pasteQR:"貼上備份碼／QR 文字匯入",previewImport:"預覽匯入內容",
 confirmImport:"確認匯入（會覆蓋現有進度）",importPreview:"匯入預覽",qrTooBig:"資料太多，QR 放唔晒，請用檔案備份。",
 termPack:"學期溫習包",termPackNote:"按學期一鍵生成筆記＋工作紙＋閃卡列印包，大字黑白友好。",
 makeTermPack:"生成學期包",searchPhon:"標音搜尋：粵拼／拼音／英文（已核對常用詞）",
 searchScope15:"搜尋範圍：科目、筆記、圖解、詞庫、遊戲、資源、銜接、AI準則、閱讀、解題、實驗、寫作；支援繁／簡／英＋粵拼／拼音（常用詞索引）",
 updateClose:"關閉更新提示",deviceFix15:"真機修正：更新提示細條、首屏瘦身、錄音權限提示、列印安全邊距"},
hans:{reading:"阅读理解",solve:"数学解题台",lab:"科学实验室",writing:"写作小工坊",coop:"亲子合作",
 readPara:"逐段朗读",vocab:"词汇提示",readQ:"理解问题",segRead:"分段读（一次一段）",nextPara:"下一段",
 solveIntro:"逐步解题：找资料→选运算→列式→检查，不直接给答案。",stepOf:"第 {a} 步／共 {b} 步",
 labIntro:"虚拟实验室：调变量、观察、写结论。模拟结果不是真数据。",observe:"观察",conclusion:"结论鹰架",
 myConclusion:"我的结论（可自己写）",runLab:"运行模拟",labSafety:"安全提示",
 writingIntro:"用开头句库和连接词，一步步写。本机检查字数标点，不上传。",openers:"开头句库",
 connectors:"连接词",paraGuide:"段落提示",checkWrite:"本机检查",sendAIWrite:"连去 AI 改卷（预览先传）",
 coopIntro:"同装置轮流答，合力完成，不对战不排名，星星共享只升。",playerTurn:"轮到 {p} 答",
 player1:"玩家一（家长）",player2:"玩家二（小朋友）",coopDone:"合作完成！共享星星",
 backupQR:"备份迁移 QR",backupQRNote:"QR 只包进度设置，自动剔除 AI Key 和录音；资料多时请用档案备份。",
 makeQR:"生成备份 QR",pasteQR:"贴上备份码／QR 文字汇入",previewImport:"预览汇入内容",
 confirmImport:"确认汇入（会覆盖现有进度）",importPreview:"汇入预览",qrTooBig:"资料太多，QR 放不下，请用档案备份。",
 termPack:"学期复习包",termPackNote:"按学期一键生成笔记＋工作纸＋闪卡打印包，大字黑白友好。",
 makeTermPack:"生成学期包",searchPhon:"标音搜索：粤拼／拼音／英文（已核对常用词）",
 searchScope15:"搜索范围：科目、笔记、图解、词库、游戏、资源、衔接、AI准则、阅读、解题、实验、写作；支援繁／简／英＋粤拼／拼音（常用词索引）",
 updateClose:"关闭更新提示",deviceFix15:"真机修正：更新提示细条、首屏瘦身、录音权限提示、打印安全边距"},
en:{reading:"Reading",solve:"Math Solver",lab:"Science Lab",writing:"Writing Studio",coop:"Co-op Play",
 readPara:"Read paragraph by paragraph",vocab:"Vocabulary hints",readQ:"Comprehension questions",segRead:"Read in segments (one at a time)",nextPara:"Next paragraph",
 solveIntro:"Step by step: find data, choose operation, write equation, check. No answer given straight away.",stepOf:"Step {a} of {b}",
 labIntro:"Virtual lab: change variables, observe, write a conclusion. Simulation, not real data.",observe:"Observation",conclusion:"Conclusion scaffold",
 myConclusion:"My conclusion (write your own)",runLab:"Run simulation",labSafety:"Safety",
 writingIntro:"Use openers and connectors to write step by step. Local word/punctuation check, nothing uploaded.",openers:"Sentence openers",
 connectors:"Connectors",paraGuide:"Paragraph guide",checkWrite:"Check locally",sendAIWrite:"Go to AI marking (preview before sending)",
 coopIntro:"Take turns on one device and finish together. No versus, no ranking, shared stars only go up.",playerTurn:"{p}'s turn",
 player1:"Player 1 (parent)",player2:"Player 2 (child)",coopDone:"Co-op complete! Shared stars",
 backupQR:"Backup migration QR",backupQRNote:"QR holds progress/settings only; AI keys and recordings are removed. Use file backup for large data.",
 makeQR:"Make backup QR",pasteQR:"Paste backup code / QR text to import",previewImport:"Preview import",
 confirmImport:"Confirm import (overwrites current progress)",importPreview:"Import preview",qrTooBig:"Too much data for a QR code. Please use file backup.",
 termPack:"Term revision pack",termPackNote:"One-tap term pack: notes + worksheets + flashcards, large-print B/W friendly.",
 makeTermPack:"Make term pack",searchPhon:"Phonetic search: Jyutping / Pinyin / English (checked common words)",
 searchScope15:"Searches subjects, notes, diagrams, dictation, games, resources, transition, rubrics, reading, solver, lab, writing; Trad/Simp/English + Jyutping/Pinyin (common-word index)",
 updateClose:"Close update notice",deviceFix15:"Device fixes: slim update bar, slimmer first screen, recording permission hints, print safe margins"}};
if(typeof I18N!=="undefined")for(const l in I18N6)Object.assign(I18N[l],I18N6[l]);
if(typeof module!=="undefined")module.exports={READING15,SOLVE15,LABS15,simulateLab,WRITING15,checkWriting,
 coopNext,coopAnswer,sanitizeBackupData,makeBackup15,parseBackup15,backupPreview15,backupQRText15,parseBackupQR15,
 TERMS15,termPackPlan15,PHON15,searchPhonetic15,normPhon15,I18N6};

/* v1.2.0 additions: mastery, dictation bank, class code, diagrams, profiles,
   transition, search, rubrics, print pack. Original content, device-only. */

/* ---- 2. Dictation word bank (original common words/sentences) ---- */
const DICT_BANK={
 chi:{voice:"zh-HK",label:"中文",bands:{
  "P1-2":[{title:"學校生活",items:["學校","朋友","老師","同學","書包","鉛筆","課室","操場","圖書","功課"]},
          {title:"家庭日常",items:["爸爸","媽媽","哥哥","姐姐","早餐","晚飯","睡覺","刷牙","洗手","回家"]},
          {title:"短句練習",items:["我愛我的學校","小貓在花園玩","我們一起讀書","今天天氣很好"]}],
  "P3-4":[{title:"校園詞彙",items:["專心","努力","合作","分享","禮貌","整齊","安靜","勇敢","誠實","負責"]},
          {title:"自然詞彙",items:["陽光","雨水","樹木","花朵","河流","山峰","海洋","微風","星星","月亮"]},
          {title:"句子練習",items:["只要努力練習就會進步","我們要珍惜每一滴水","讀書使人增長知識"]}],
  "P5-6":[{title:"成語選讀",items:["專心致志","持之以恆","互相幫助","愛護環境","珍惜時間","勇於嘗試"]},
          {title:"寫作詞彙",items:["描寫","觀察","感受","想像","段落","中心思想","連接詞","修辭"]},
          {title:"長句練習",items:["保護環境是每個人的責任","遇到困難時不要輕易放棄","閱讀能開闊我們的眼界"]}]}},
 eng:{voice:"en",label:"English",bands:{
  "P1-2":[{title:"School words",items:["school","teacher","friend","book","pencil","bag","desk","chair","apple","banana"]},
          {title:"Family & home",items:["mother","father","sister","brother","home","happy","morning","water","bread","milk"]},
          {title:"Short sentences",items:["I love my school","The cat is small","We play together","It is sunny today"]}],
  "P3-4":[{title:"Action words",items:["running","reading","writing","swimming","helping","sharing","listening","learning","playing","cooking"]},
          {title:"Nature words",items:["river","mountain","forest","flower","rainbow","weather","season","animal","garden","ocean"]},
          {title:"Sentences",items:["She reads a book every day","We should drink more water","The library is quiet"]}],
  "P5-6":[{title:"Study words",items:["knowledge","environment","important","different","together","practice","question","answer","remember","improve"]},
          {title:"Writing words",items:["paragraph","describe","imagine","opinion","example","however","therefore","finally","because","although"]},
          {title:"Long sentences",items:["Reading helps us learn new things","We must protect our environment","Practice makes progress every day"]}]}},
 pth:{voice:"zh-CN",label:"普通話",bands:{
  "P1-2":[{title:"禮貌用語",items:["你好","謝謝","再見","請問","對不起","沒關係","老師好","早上好"]},
          {title:"日常詞彙",items:["學校","朋友","媽媽","爸爸","蘋果","香蕉","喝水","吃飯","睡覺","回家"]}],
  "P3-4":[{title:"校園會話",items:["我喜歡讀書","我們一起玩吧","請你幫幫我","今天天氣真好","我每天做運動"]},
          {title:"詞彙練習",items:["努力","專心","合作","分享","禮貌","整齊","勇敢","誠實"]}],
  "P5-6":[{title:"句子練習",items:["保護環境人人有責","只要堅持就能成功","閱讀讓我們增長知識","遇到困難不要放棄"]},
          {title:"詞彙練習",items:["環境","知識","重要","練習","問題","回答","記住","進步"]}]}}
};

/* ---- 4. Original SVG diagrams, one per subject (text-first, aria labelled) ---- */
function _svg(title,inner){return `<svg viewBox="0 0 320 180" role="img" aria-label="${title}" style="width:100%;max-width:520px;height:auto;background:#fff;border:2px solid #e5e7eb;border-radius:12px"><title>${title}</title>${inner}</svg>`}
const _tx=(x,y,s,size=15,fill="#1f2937",anchor="middle")=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-family="sans-serif">${s}</text>`;
const DIAGRAMS={
 chi:{title:"句子結構圖",desc:"一句完整句子有主角同做嘅事：邊個＋做甚麼＋結果。例：小貓（邊個）在花園玩（做甚麼），玩得好開心（結果）。",
  svg:_svg("句子結構：邊個做甚麼結果",`<rect x="15" y="60" width="85" height="55" rx="10" fill="#fee2e2"/>${_tx(57,92,"邊個")}<rect x="118" y="60" width="85" height="55" rx="10" fill="#fef3c7"/>${_tx(160,92,"做甚麼")}<rect x="220" y="60" width="85" height="55" rx="10" fill="#dcfce7"/>${_tx(262,92,"結果")}${_tx(109,92,"＋",20)}${_tx(211,92,"＋",20)}${_tx(160,150,"小貓 在花園玩 玩得好開心",14)}`)},
 eng:{title:"Sentence pattern 圖",desc:"English sentence pattern: Who + verb + what. Example: She (who) reads (verb) a book (what).",
  svg:_svg("Sentence pattern who verb what",`<rect x="15" y="60" width="85" height="55" rx="10" fill="#dbeafe"/>${_tx(57,92,"Who")}<rect x="118" y="60" width="85" height="55" rx="10" fill="#fef3c7"/>${_tx(160,92,"verb")}<rect x="220" y="60" width="85" height="55" rx="10" fill="#dcfce7"/>${_tx(262,92,"what")}${_tx(109,92,"+",20)}${_tx(211,92,"+",20)}${_tx(160,150,"She reads a book",14)}`)},
 math:{title:"分數圖",desc:"分數 3/4：把一個圓平均分成 4 份（分母），取其中 3 份（分子）。分母係平均分份數，分子係取嘅份數。",
  svg:_svg("分數四分之三圓形圖",`<circle cx="110" cy="90" r="62" fill="#e5e7eb"/><path d="M110 90 L110 28 A62 62 0 1 1 48 90 Z" fill="#f59e0b"/><line x1="110" y1="28" x2="110" y2="152" stroke="#fff" stroke-width="3"/><line x1="48" y1="90" x2="172" y2="90" stroke="#fff" stroke-width="3"/>${_tx(240,75,"3",30)}<line x1="215" y1="88" x2="265" y2="88" stroke="#1f2937" stroke-width="3"/>${_tx(240,122,"4",30)}${_tx(240,155,"取3份／共4份",13)}`)},
 sci:{title:"水循環圖",desc:"水循環：太陽令水蒸發上升，冷卻凝結成雲，落雨返地面，再流入河流海洋，循環不息。",
  svg:_svg("水循環蒸發凝結降水",`<circle cx="55" cy="42" r="24" fill="#fbbf24"/>${_tx(55,48,"太陽",13)}<ellipse cx="200" cy="45" rx="55" ry="20" fill="#bfdbfe"/>${_tx(200,50,"雲（凝結）",13)}<path d="M95 130 Q90 90 130 62" stroke="#2563eb" stroke-width="4" fill="none" marker-end="url(#a)"/>${_tx(78,105,"蒸發",13,"#2563eb")}${[170,200,230].map(x=>`<line x1="${x}" y1="72" x2="${x-8}" y2="105" stroke="#2563eb" stroke-width="3"/>`).join("")}${_tx(255,95,"降水",13,"#2563eb")}<path d="M0 150 Q80 132 160 150 T320 150 V180 H0 Z" fill="#93c5fd"/>${_tx(160,168,"河流・海洋",13)}<defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#2563eb"/></marker></defs>`)},
 hum:{title:"社區設施概念圖",desc:"社區入面有唔同設施服務居民：學校學習、圖書館閱讀、診所睇病、公園玩耍休息、街市買食物。",
  svg:_svg("社區設施學校圖書館診所公園街市",[["學校",45,"#fee2e2"],["圖書館",110,"#dbeafe"],["診所",175,"#dcfce7"],["公園",240,"#fef3c7"]].map(([s,x,c])=>`<rect x="${x-28}" y="55" width="56" height="60" rx="8" fill="${c}"/><path d="M${x-32} 55 L${x} 30 L${x+32} 55 Z" fill="#9ca3af"/>${_tx(x,90,s,13)}`).join("")+`<rect x="20" y="140" width="280" height="14" rx="7" fill="#d1d5db"/>${_tx(160,172,"設施服務居民日常需要",13)}`)},
 gs:{title:"3R 環保圖",desc:"環保 3R：減廢（少買少用）、重用（用完再用）、回收（分類回收）。源頭減廢最有效。",
  svg:_svg("環保三R減廢重用回收",[["減廢","Reduce",70,"#dcfce7"],["重用","Reuse",160,"#fef3c7"],["回收","Recycle",250,"#dbeafe"]].map(([s,e,x,c])=>`<circle cx="${x}" cy="80" r="42" fill="${c}"/>${_tx(x,78,s,17)}${_tx(x,100,e,11)}`).join("")+_tx(160,158,"先減廢，再重用，最後回收",14))},
 pth:{title:"四聲圖",desc:"普通話四聲：一聲高平（mā）、二聲上揚（má）、三聲先降後升（mǎ）、四聲下降（mà）。",
  svg:_svg("普通話四聲聲調圖",`<line x1="30" y1="45" x2="75" y2="45" stroke="#dc2626" stroke-width="4"/>${_tx(52,75,"一聲 mā",13)}<line x1="105" y1="70" x2="150" y2="40" stroke="#ea580c" stroke-width="4"/>${_tx(127,95,"二聲 má",13)}<path d="M180 50 L205 78 L230 42" stroke="#16a34a" stroke-width="4" fill="none"/>${_tx(205,105,"三聲 mǎ",13)}<line x1="255" y1="40" x2="300" y2="75" stroke="#2563eb" stroke-width="4"/>${_tx(277,100,"四聲 mà",13)}${_tx(160,150,"高平・上揚・先降後升・下降",14)}`)},
 mus:{title:"音符時值圖",desc:"音符時值逐級減半：全音符 4 拍、二分音符 2 拍、四分音符 1 拍、八分音符半拍。",
  svg:_svg("音符時值全音符二分四分八分",[["𝅝","全音符","4拍",55],["𝅗𝅥","二分","2拍",130],["♩","四分","1拍",205],["♪","八分","半拍",275]].map(([n,s,b,x])=>`${_tx(x,80,n,44)}${_tx(x,118,s,13)}${_tx(x,140,b,13,"#6b7280")}`).join("")+_tx(160,168,"時值逐級減半",13))},
 art:{title:"三原色混色圖",desc:"顏料三原色紅、黃、藍：紅加黃變橙，黃加藍變綠，紅加藍變紫。",
  svg:_svg("三原色紅黃藍混色橙綠紫",`<circle cx="130" cy="70" r="42" fill="#ef4444" fill-opacity="0.75"/><circle cx="190" cy="70" r="42" fill="#3b82f6" fill-opacity="0.75"/><circle cx="160" cy="112" r="42" fill="#facc15" fill-opacity="0.75"/>${_tx(105,62,"紅",15,"#fff")}${_tx(215,62,"藍",15,"#fff")}${_tx(160,140,"黃",15)}${_tx(160,172,"紅+黃=橙　黃+藍=綠　紅+藍=紫",13)}`)},
 pe:{title:"運動前後圖",desc:"運動流程：運動前熱身、運動中適量飲水量力而為、運動後緩和伸展。不舒服要停下告訴成人。",
  svg:_svg("運動前熱身中飲水後伸展",[["熱身","運動前",60,"#fee2e2"],["飲水","運動中",160,"#dbeafe"],["伸展","運動後",260,"#dcfce7"]].map(([s,e,x,c])=>`<rect x="${x-42}" y="55" width="84" height="58" rx="12" fill="${c}"/>${_tx(x,82,s,18)}${_tx(x,103,e,12)}`).join("")+_tx(110,88,"→",22)+_tx(210,88,"→",22)+_tx(160,152,"不舒服停下，告訴成人",14))},
 stem:{title:"迴圈概念圖",desc:"迴圈即係重複做：開始→做一步→未完成就返轉頭再做→完成先停。例：重複行前 4 次畫正方形。",
  svg:_svg("迴圈重複執行概念圖",`<rect x="20" y="65" width="70" height="50" rx="10" fill="#dcfce7"/>${_tx(55,95,"開始")}<rect x="125" y="65" width="80" height="50" rx="10" fill="#fef3c7"/>${_tx(165,95,"做一步")}<rect x="240" y="65" width="70" height="50" rx="10" fill="#dbeafe"/>${_tx(275,95,"完成")}${_tx(107,95,"→",20)}${_tx(222,95,"→",20)}<path d="M165 65 Q165 25 105 32 Q60 38 55 62" stroke="#ea580c" stroke-width="3" fill="none"/>${_tx(110,24,"未完成：重複",13,"#ea580c")}${_tx(160,152,"例：重複「行前＋轉彎」4 次畫正方形",13)}`)}
};

/* ---- 6. Transition checklists (gentle, no guarantees, no anxiety selling) ---- */
const TRANSITION={
 k3:{title:"🌱 升小銜接（K3 → P1）",note:"慢慢嚟，唔使同人比較。每個小朋友步伐唔同，適應需要時間，家長陪伴最重要。呢度唔係入學保證，只係生活習慣小提示。",
  items:[["自己執書包","一齊用圖卡清單執書包，慢慢放手俾小朋友自己檢查。"],
   ["去洗手間同洗手","練習自己去洗手間、洗手、抹手，唔舒服識得話俾老師知。"],
   ["坐定聽故事","由 5 分鐘開始，慢慢加長，聽完講返一句最鍾意嘅部分。"],
   ["識寫自己名","練習認同寫自己個名，唔使寫得靚，認得就好。"],
   ["開飯盒水樽","在家練習開關飯盒、水樽同拉鏈，減少返學手忙腳亂。"],
   ["講出需要","練習講「我想去洗手間」「我唔明，可唔可以再講一次」。"],
   ["作息慢慢調","開學前一兩星期慢慢調早瞓早起，唔使一夜改變。"],
   ["認識新環境","如學校有開放日，陪小朋友行下校園，影相留念減陌生感。"]]},
 p6:{title:"🚀 升中準備（P6 → S1）",note:"中學科目多咗、節奏快咗，提早認識就唔使驚。呢度唔俾升學保證，唔販賣焦慮，只幫你認識新階段、建立好習慣。",
  items:[["認識新科目","中學有綜合科學、中國歷史、地理、公民經濟與社會等，係小學科目嘅延伸，唔係全新世界。"],
   ["自己記功課","用手冊或清單記低每日功課同測驗日期，唔再靠家長提醒晒。"],
   ["溫習小步走","每日 3 小步：睇筆記、做幾題、重溫錯題，好過臨考先一次過溫晒。"],
   ["英文多接觸","每日讀一小段英文、聽英文歌或短片，累積詞彙唔使死背。"],
   ["時間管理","用計時器分段做功課，做 25 分鐘休息 5 分鐘，攰就停。"],
   ["識得求助","唔明就問老師同學，唔好收埋；學校有輔導老師可以傾。"],
   ["交通同安全","提早練習返學路線，記低緊急聯絡方法。"],
   ["興趣同休息","保留運動同興趣時間，瞓夠覺，學習先有效率。"]]}
};

/* ---- 8. AI marking rubric templates (gentle, no school scores) ---- */
const RUBRICS=[
 {id:"chi-essay",sub:"chi",name:"中文作文",points:["內容切題，有具體例子","分段清楚，段落有中心句","句子完整，標點正確","用詞生動，有自己想法"],
  prompt:"你是溫和的小學中文老師。按準則（內容切題有例子／分段清楚有中心句／句子完整標點正確／用詞生動有想法）給評語：先讚賞做得好之處，指出 1-2 個可改進位並示範改寫一句，最後給下一小步。唔好給分數，唔好同其他學生比較。"},
 {id:"eng-writing",sub:"eng",name:"英文寫作 English Writing",points:["Ideas clear with examples","Paragraphs organised","Grammar and spelling checked","Linking words used (firstly, however, finally)"],
  prompt:"You are a gentle primary English teacher. Mark with this rubric (clear ideas with examples / organised paragraphs / grammar and spelling / linking words). Praise strengths first, point out 1-2 improvements with a corrected example sentence, end with one next step. Do not give a score or compare with other students."},
 {id:"math-steps",sub:"math",name:"數學步驟",points:["列式正確，步驟齊全","計算準確，單位寫明","答案合理，有驗算","字跡整齊，格式清楚"],
  prompt:"你是溫和的小學數學老師。按準則（列式正確步驟齊全／計算準確單位寫明／答案合理有驗算／格式清楚）檢查學生解題：指出哪一步開始出錯、正確做法是甚麼、給一條同類小練習。唔好給分數，唔好直接只俾答案。"},
 {id:"sci-report",sub:"sci",name:"科學探究報告",points:["問題清楚，有預測","公平測試，只改一個因素","記錄準確，有單位","結論跟證據，唔誇大"],
  prompt:"你是溫和的小學科學老師。按準則（問題清楚有預測／公平測試只改一個因素／記錄準確有單位／結論跟證據）給評語：讚賞探究態度，指出記錄或結論可改進位，給下一小步。唔好給分數。"},
 {id:"general",sub:"",name:"一般開放題",points:["答中問題重點","有理由或例子支持","表達清楚有條理","有自己想法"],
  prompt:"你是溫和的小學老師。按準則（答中重點／有理由例子／表達清楚／有自己想法）給評語：先讚賞，指出 1-2 個改進位並示範，最後給下一小步。唔好給分數，唔好比較其他學生。"}
];

/* ---- 1. Mastery + error classification (pure) ---- */
function masteryLevel({checked=false,attempts=0,correct=0,games=0}={}){
 const acc=attempts?correct/attempts:0;
 if(checked&&(acc>=0.6||games>0||attempts===0))return"steady";
 if(checked||attempts>0||games>0)return"practising";
 return"notStarted";
}
const ERROR_TYPES=[
 ["calc","計算小失誤",/計算|加|減|乘|除|\+|−|×|÷|答案是|等於/],
 ["unit","單位／格式",/單位|cm|kg|m²|格式|標點/],
 ["vocab","詞彙未熟",/詞|字|拼音|量詞|相反|意思/],
 ["concept","概念未清",/概念|分母|分子|生產者|公平|絕緣|導電/],
 ["reading","審題／理解",/中心|主旨|段落|理解|問題/],
 ["steps","步驟次序",/步驟|次序|先|然後|流程/]];
function classifyError(q){const s=String((q&&q.q)||"")+" "+String((q&&q.explain)||"");
 for(const[id,label,re]of ERROR_TYPES)if(re.test(s))return{id,label};
 return{id:"other",label:"其他小失誤"};}

/* ---- 3. Class code encode/decode (seed-based, reproducible) ---- */
const CLASS_SUBS=["chi","eng","math","sci","hum","gs","pth","mus","art","pe","stem"];
function _check36(s){let h=2166136261;for(const c of String(s)){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return((h>>>0)%1296).toString(36).toUpperCase().padStart(2,"0")}
function encodeClassCode({subject,grade=3,diff=2,count=10,type="mc",seed}={}){
 if(!CLASS_SUBS.includes(subject))throw new Error("unknown subject");
 const sd=String(seed||Math.random().toString(36).slice(2,8)).toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8)||"SEED01";
 const t={mc:"m",fill:"f",match:"p",order:"o",pic:"g",short:"s",mixed:"x"}[type]||"m";
 const body=`AQ-${subject}-${grade}${diff}${String(count).padStart(2,"0")}-${t}-${sd}`;
 return body+"-"+_check36(body);
}
function decodeClassCode(code){
 const m=String(code||"").trim().toUpperCase().match(/^AQ-([A-Z]+)-([1-6])([1-3])(\d{2})-([MFPOGSX])-([A-Z0-9]{2,8})-([A-Z0-9]{2})$/);
 if(!m)return null;
 const subject=m[1].toLowerCase();if(!CLASS_SUBS.includes(subject))return null;
 const body=`AQ-${subject}-${m[2]}${m[3]}${m[4]}-${m[5].toLowerCase()}-${m[6]}`;
 if(_check36(body)!==m[7])return null;
 return{subject,grade:+m[2],diff:+m[3],count:+m[4],type:{m:"mc",f:"fill",p:"match",o:"order",g:"pic",s:"short",x:"mixed"}[m[5].toLowerCase()],seed:body+"-"+m[7],code:body+"-"+m[7]};
}

/* ---- 5. Profiles migration (pure) ---- */
const PROFILE_KEYS=["stars","check","reviewBox","wrongWords","gamesPlayed","favs","recent","plan","planDone","sen","bigFont","contrast","reduceMotion","grade","wsStats"];
function migrateProfiles(existing){
 if(existing&&Array.isArray(existing.profiles)&&existing.profiles.length)
  return{profiles:existing.profiles,cur:existing.cur||existing.profiles[0].id,migrated:false};
 return{profiles:[{id:"p1",name:"小朋友 1"}],cur:"p1",migrated:true};
}
function profileKey(cur,key){return cur==="p1"?key:cur+"_"+key}

/* ---- 7. Site search (pure; trad/simp/english keywords) ---- */
function searchAll(q,{subjects=[],notes={},res={},games=[],dictBank={},diagrams={},transition={},rubrics=[]}={}){
 const needle=String(q||"").trim().toLowerCase();if(!needle)return[];
 const hit=s=>String(s||"").toLowerCase().includes(needle);const out=[];
 for(const s of subjects){
  if(hit(s.name.hant)||hit(s.name.hans)||hit(s.name.en))out.push({kind:"subject",sub:s.id,title:s.name.hant,detail:s.desc||""});
  (notes[s.id]||[]).forEach((n,i)=>{if(hit(n[1])||hit(n[2])||hit(n[3]))out.push({kind:"note",sub:s.id,idx:i,title:n[1],detail:n[2]})});
  (res[s.id]||[]).forEach(r=>{if(hit(r.title))out.push({kind:"resource",sub:s.id,title:r.title,detail:r.type||"",url:r.url})});
  const d=diagrams[s.id];if(d&&(hit(d.title)||hit(d.desc)))out.push({kind:"diagram",sub:s.id,title:d.title,detail:d.desc});
 }
 for(const g of games)if(hit(g.name)||hit(g.how))out.push({kind:"game",sub:g.sub,title:g.name,detail:g.how});
 for(const langKey in dictBank){const bank=dictBank[langKey];
  for(const band in bank.bands)for(const set of bank.bands[band])
   if(hit(set.title)||set.items.some(hit))out.push({kind:"dict",langKey,band,title:bank.label+"默書："+set.title,detail:set.items.slice(0,6).join("、")});}
 for(const k in transition){const tr=transition[k];
  if(hit(tr.title))out.push({kind:"transition",key:k,title:tr.title,detail:tr.note});
  tr.items.forEach(([t,d])=>{if(hit(t)||hit(d))out.push({kind:"transition",key:k,title:t,detail:d})});}
 for(const r of rubrics)if(hit(r.name)||r.points.some(hit))out.push({kind:"rubric",sub:r.sub,title:"AI準則："+r.name,detail:r.points.join("；")});
 return out.slice(0,60);
}

/* ---- i18n v1.2 ---- */
const I18N3={
 hant:{mastery:"掌握度地圖",notStarted:"未開始",practising:"練習中",steady:"漸穩",errorTypes:"常見錯因",nextSuggest:"下一步建議",
  dictBank:"默書詞庫（內置）",loadSet:"載入呢組",classCode:"教師派卷碼",makeCode:"生成派卷碼",enterCode:"入碼做同一份",yourCode:"派卷碼",
  scanQR:"掃 QR 或入碼，唔使開帳戶",diagram:"筆記圖解",readDiagram:"朗讀圖解說明",profiles:"小朋友檔案",addProfile:"新增檔案",
  renameProfile:"改名",deleteProfile:"刪除檔案",curProfile:"而家用緊",transition:"升小／升中銜接",printPack:"離線列印包",
  printPackNote:"一鍵列印本週筆記＋工作紙＋閃卡（大字黑白友好）。首次開啟需要網絡，之後核心功能可離線使用。",
  rubricTpl:"AI 改卷準則範本",applyRubric:"套用準則",searchScope:"搜尋範圍：科目、筆記、圖解、詞庫、遊戲、資源、銜接、AI準則（繁／簡／英關鍵字）",
  copyCode:"複製派卷碼",codeInvalid:"派卷碼唔正確，檢查下再入。",teacherMake:"老師生成",studentEnter:"學生入碼"},
 hans:{mastery:"掌握度地图",notStarted:"未开始",practising:"练习中",steady:"渐稳",errorTypes:"常见错因",nextSuggest:"下一步建议",
  dictBank:"默书词库（内置）",loadSet:"载入这组",classCode:"教师派卷码",makeCode:"生成派卷码",enterCode:"入码做同一份",yourCode:"派卷码",
  scanQR:"扫 QR 或入码，不用开账户",diagram:"笔记图解",readDiagram:"朗读图解说明",profiles:"小朋友档案",addProfile:"新增档案",
  renameProfile:"改名",deleteProfile:"删除档案",curProfile:"正在使用",transition:"升小／升中衔接",printPack:"离线打印包",
  printPackNote:"一键打印本周笔记＋工作纸＋闪卡（大字黑白友好）。首次开启需要网络，之后核心功能可离线使用。",
  rubricTpl:"AI 改卷准则范本",applyRubric:"套用准则",searchScope:"搜索范围：科目、笔记、图解、词库、游戏、资源、衔接、AI准则（繁／简／英关键词）",
  copyCode:"复制派卷码",codeInvalid:"派卷码不正确，检查后再入。",teacherMake:"老师生成",studentEnter:"学生入码"},
 en:{mastery:"Mastery Map",notStarted:"Not started",practising:"Practising",steady:"Getting steady",errorTypes:"Common error types",nextSuggest:"Next suggestion",
  dictBank:"Built-in dictation bank",loadSet:"Load this set",classCode:"Teacher class code",makeCode:"Make class code",enterCode:"Enter code for same sheet",yourCode:"Class code",
  scanQR:"Scan QR or enter code — no account needed",diagram:"Note diagram",readDiagram:"Read diagram aloud",profiles:"Child profiles",addProfile:"Add profile",
  renameProfile:"Rename",deleteProfile:"Delete profile",curProfile:"Now using",transition:"School transition",printPack:"Offline print pack",
  printPackNote:"Print this week's notes + worksheet + flashcards in one go (large print, B/W friendly). First load needs internet; core features then work offline.",
  rubricTpl:"AI marking rubric templates",applyRubric:"Apply rubric",searchScope:"Searches subjects, notes, diagrams, dictation bank, games, resources, transition and rubrics (Trad/Simp/English keywords)",
  copyCode:"Copy code",codeInvalid:"That code is not correct. Please check and try again.",teacherMake:"Teacher: make code",studentEnter:"Student: enter code"}};
if(typeof I18N!=="undefined")for(const l in I18N3)Object.assign(I18N[l],I18N3[l]);
if(typeof module!=="undefined")module.exports={DICT_BANK,DIAGRAMS,TRANSITION,RUBRICS,masteryLevel,classifyError,ERROR_TYPES,encodeClassCode,decodeClassCode,CLASS_SUBS,migrateProfiles,profileKey,PROFILE_KEYS,searchAll,I18N3};

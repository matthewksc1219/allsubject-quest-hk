/* v1.6.0 reliability + content-depth batch: unified speech engine (iOS fix),
monthly parent report, teacher class pack, offline pack status, i18n.
Heavy content lives in js/data16.js (lazy, not first screen). */

/* ---- 1. Unified speech engine: sentence queue, no cancel-eats-speech race ----
Root causes fixed (real-device iPhone Safari silence in a sibling app):
- cancel() immediately followed by speak() -> iOS eats the new utterance.
Fix: generation counter + delay after cancel before speaking.
- Long single utterance silently truncated by iOS. Fix: split into
sentences / short chunks and queue them one by one.
- getVoices() empty at first -> wrongly judged "no voice", or picked a
Putonghua voice for Cantonese. Fix: wait for voiceschanged (bounded),
strict language preference (zh-HK/yue, zh-CN/cmn, en separate), and
never force a wrong-language voice; utterance.lang still set.
- Silent failure. Fix: every state change reported via onStatus so the
UI can show big-text status / error instead of saying nothing. */
function splitSentences16(text,maxLen){
const cap=maxLen||90;const out=[];
const raw=String(text||"").replace(/\s+/g," ").trim();
if(!raw)return out;
const parts=raw.match(/[^。！？!?；;.\n]+[。！？!?；;.]*\s*/g)||[raw];
for(const part of parts){
let s=part.trim();if(!s)continue;
while(s.length>cap){
let cut=-1;
for(const sep of["，","、",",","：",":"," "]){
const i=s.lastIndexOf(sep,cap);if(i>cap*0.4){cut=i+1;break}}
if(cut<0)cut=cap;
out.push(s.slice(0,cut).trim());s=s.slice(cut).trim();
}
if(s)out.push(s);
}
return out.filter(Boolean);
}
function pickVoice16(voices,langCode){
const vs=(voices||[]).filter(v=>v&&v.lang);
const lang=String(langCode||"zh-HK").toLowerCase();
const norm=v=>String(v.lang).toLowerCase().replace("_","-");
const exact=vs.find(v=>norm(v)===lang);
if(exact)return exact;
if(lang==="zh-hk"||lang.startsWith("yue")){
return vs.find(v=>norm(v).startsWith("yue"))||
vs.find(v=>norm(v)==="zh-hk")||
vs.find(v=>/cantonese|粵|廣東|hong kong|sin-ji/i.test(v.name||""))||null;
}
if(lang==="zh-cn"||lang.startsWith("cmn")||lang==="zh"){
return vs.find(v=>norm(v).startsWith("cmn"))||
vs.find(v=>norm(v)==="zh-cn"||norm(v)==="zh-hans")||
vs.find(v=>/putonghua|普通話|mandarin|mei-jia|ting-ting/i.test(v.name||""))||null;
}
if(lang.startsWith("en")){
return vs.find(v=>norm(v)==="en-hk")||vs.find(v=>norm(v).startsWith("en"))||null;
}
return vs.find(v=>norm(v).startsWith(lang.slice(0,2)))||null;
}
function createSpeechEngine16(deps){
deps=deps||{};
const synth=deps.synth||null;
const Utterance=deps.Utterance||null;
const schedule=deps.schedule||((fn,ms)=>setTimeout(fn,ms));
const onStatus=deps.onStatus||(()=>{});
const cancelDelay=deps.cancelDelay==null?180:deps.cancelDelay;
const voiceWaitMs=deps.voiceWaitMs==null?700:deps.voiceWaitMs;
let gen=0,speaking=false;
function status(state,extra){try{onStatus(Object.assign({state},extra||{}))}catch(e){}}
function voices(){try{return synth?synth.getVoices()||[]:[]}catch(e){return[]}}
function speak(texts,langCode,opts){
opts=opts||{};
const myGen=++gen;
if(!synth||!Utterance){status("unsupported",{lang:langCode});return false}
const list=(Array.isArray(texts)?texts:[texts]).filter(x=>String(x||"").trim());
if(!list.length){status("empty",{lang:langCode});return false}
const repeat=Math.max(1,Math.min(3,opts.repeat||1));
let queue=[];
for(let r=0;r<repeat;r++)for(const t of list)queue.push(...splitSentences16(t,opts.maxLen));
if(!queue.length){status("empty",{lang:langCode});return false}
/* gesture unlock: resume inside the user-gesture call stack */
try{if(synth.resume)synth.resume()}catch(e){}
try{synth.cancel()}catch(e){}
speaking=true;
status("preparing",{lang:langCode,total:queue.length});
const begin=()=>{
if(myGen!==gen)return;
const vs=voices();
const voice=pickVoice16(vs,langCode);
if(!vs.length){speaking=false;
status("error",{lang:langCode,reason:"no-voices",voiceCount:0});return}
if(!voice)status("novoice",{lang:langCode,voiceCount:vs.length});
let i=0,startedCount=0,errorCount=0;
const next=()=>{
if(myGen!==gen)return;
if(i>=queue.length){speaking=false;
if(!startedCount)status("error",{lang:langCode,reason:"never-started",total:queue.length});
else status("done",{lang:langCode,total:queue.length,errors:errorCount});return}
const text=queue[i];const idx=i;i++;
let u;
try{u=new Utterance(text)}catch(e){status("error",{lang:langCode,message:String(e&&e.message||e)});next();return}
u.lang=langCode||"zh-HK";
u.rate=Math.max(0.5,Math.min(1.5,opts.rate||0.9));
if(voice)u.voice=voice;
let done=false,started=false;
const fin=err=>{
if(done||myGen!==gen)return;done=true;
if(err&&err!=="interrupted"&&err!=="canceled"){errorCount++;
status("error",{lang:langCode,message:String(err),text});}
next();
};
u.onstart=()=>{started=true;startedCount++};
u.onend=()=>{if(!started){started=true;startedCount++}fin(null)};
u.onerror=e=>fin((e&&e.error)||"speech-error");
status("speaking",{lang:langCode,text,index:idx+1,total:queue.length,
voiceName:voice?voice.name:"",voiceLang:voice?voice.lang:""});
try{synth.speak(u)}catch(e){fin(String(e&&e.message||e));return}
/* timeout guard: iOS sometimes never fires onend */
const est=Math.min(20000,Math.max(2500,text.length*380/(opts.rate||0.9)+2500));
schedule(()=>{if(!started)fin("no-start")},3500);
schedule(()=>fin(started?null:"no-start"),est);
};
/* delay after cancel so iOS does not eat the first utterance */
schedule(next,cancelDelay);
};
if(voices().length){begin()}
else{
let started=false;
const go=()=>{if(!started){started=true;begin()}};
try{
if(synth.addEventListener)synth.addEventListener("voiceschanged",go,{once:true});
else synth.onvoiceschanged=go;
}catch(e){}
schedule(go,voiceWaitMs);
}
return true;
}
function stop(){
gen++;speaking=false;
try{if(synth)synth.cancel()}catch(e){}
status("stopped",{});
}
return{speak,stop,isSpeaking:()=>speaking,generation:()=>gen,voices,
pickVoice:langCode=>pickVoice16(voices(),langCode)};
}

/* ---- 7. Parent monthly report (no ranking, no comparison) ---- */
function monthTrend16(hist,cur){
const months=Object.keys(hist||{}).sort();
const prevKey=months.filter(m=>m<(cur&&cur.month||"9999")).pop();
if(!prevKey||!cur)return{hasPrev:false,lines:["今個月係第一份月報，下個月就可以睇到慢慢進步嘅趨勢。"]};
const p=hist[prevKey];
const dStars=(cur.stars||0)-(p.stars||0);
const dCheck=(cur.checkDone||0)-(p.checkDone||0);
const lines=[];
lines.push("同上個月比：星星"+(dStars>=0?"多咗 "+dStars+" 粒":"保持住")+"（只升不跌，唔同其他小朋友比較）。");
lines.push("學習重點完成"+(dCheck>0?"多咗 "+dCheck+" 項":dCheck===0?"同上個月一樣，慢慢嚟":"今個月節奏慢啲，休息都係學習一部分")+"。");
return{hasPrev:true,prevMonth:prevKey,dStars,dCheck,lines};
}
function monthlyReportText16(o){
o=o||{};
const trend=o.trend||monthTrend16(o.hist,o);
const lines=["家長月報（P"+(o.grade||3)+"・"+(o.month||"今個月")+"）",
"星星總數："+(o.stars||0)+"（只升不跌，唔排名唔比較）",
"學習重點完成："+(o.checkDone||0)+"/"+(o.checkTotal||0),
"玩過遊戲科目："+(o.gamesPlayed||0)+" 科",
"重溫箱待溫："+(o.reviewCount||0)+" 項"];
if(o.topError)lines.push("最常見錯因："+o.topError+"（陪孩子慢慢練呢一類，唔使一次過改晒）");
lines.push(...trend.lines);
lines.push("下個月小建議："+(o.subjectName?
"每星期陪孩子睇一小段"+o.subjectName+"筆記，做幾題工作紙，玩一款小遊戲；攰就休息。":
"每星期揀一科睇一小段筆記，做幾題工作紙，玩一款小遊戲；攰就休息。"));
lines.push("（本機生成，唔係診斷，唔比較其他小朋友，資料只存裝置）");
return lines.join("\n");
}

/* ---- 8. Teacher class pack: codes + answer sheet + projection checklist ---- */
const CLASS_TYPES16=["mc","fill","match","order","mixed"];
function classPack16(o){
o=o||{};
const types=(o.types&&o.types.length?o.types:CLASS_TYPES16);
const seedBase=String(o.seedBase||"CLASS").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8)||"CLASS";
const codes=types.map((type,i)=>{
const seed=seedBase+(i+1);
const code=o.encode?o.encode({subject:o.subject,grade:o.grade,diff:o.diff,count:o.count,type,seed}):"";
return{type,seed,code};
});
return{subject:o.subject,grade:o.grade,diff:o.diff,count:o.count,codes,
checklist:["課前：逐個派卷碼試開一次，確認題量同難度啱班級。",
"派卷：學生掃 QR 或入碼，唔使開帳戶，唔收集學生資料。",
"課堂：用投屏模式大字逐題出，撳揭示答案先講解。",
"課後：答案冊只俾老師對答案；錯題入學生自己裝置嘅錯題本慢慢練。",
"SEN：容許延時、休息、跳題；唔排名、唔公開比較分數。"],
note:"唔收集學生資料；派卷碼只包科目、年級、難度、題量、題型同種子。"};
}
function answerSheetText16(pack,sheets){
const lines=["教師班級包答案冊（"+pack.subject+"・P"+pack.grade+"）",pack.note];
(sheets||[]).forEach((ws,i)=>{
const c=pack.codes[i]||{};
lines.push("","派卷碼："+(c.code||""));
(ws||[]).forEach((q,j)=>lines.push((j+1)+". "+q.q+" → "+q.answer));
});
lines.push("","投屏清單：",...pack.checklist.map(x=>"☐ "+x));
return lines.join("\n");
}

/* ---- 9. Offline pack status (honest: first open needs network) ---- */
const OFFLINE_ASSETS16=["index.html", "css/styles.css", "js/data.js", "js/data2.js", "js/core.js", "js/i18n.js", "js/v11.js", "js/app.js", "js/sen.js", "js/v12.js", "js/app12.js", "js/v13.js", "js/app13.js", "js/v14.js", "js/app14.js", "js/data14-notes.js", "js/data14-content.js", "js/v15.js", "js/app15.js", "js/v16.js", "js/app16.js", "js/data16.js", "js/v17.js", "js/app17.js", "js/app17b.js", "js/data17.js", "js/vendor-qrcode.js", "manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png", "version.json"];
function offlineStatus16(cachedUrls,subjectIds){
const cached=new Set((cachedUrls||[]).map(u=>{
const s=String(u);const i=s.indexOf("://");
const path=i>=0?s.slice(s.indexOf("/",i+3)+1):s.replace(/^\.?\//,"");
return path.split("?")[0]||"index.html";
}));
const missing=OFFLINE_ASSETS16.filter(a=>!cached.has(a));
const ready=missing.length===0;
return{ready,missing,cachedCount:OFFLINE_ASSETS16.length-missing.length,
total:OFFLINE_ASSETS16.length,
subjects:(subjectIds||[]).map(id=>({id,ready,
note:ready?"筆記、工作紙、遊戲、默書可離線用；外部資源連結仍需網絡。":
"未齊離線包：首次開啟需要網絡，撳「準備離線包」下載齊先可斷網用。"})),
note:"首次開啟需要網絡；離線包齊全後核心功能可斷網使用。外部學習資源連結本身需要網絡。"};
}

/* ---- i18n v1.6 ---- */
const I18N7={
hant:{speechTest:"測試朗讀",speechStop:"停止朗讀",speechReady:"朗讀準備中…",
speechSpeaking:"朗讀緊",speechDone:"朗讀完成",speechStopped:"已停止朗讀",
speechNoVoice:"未偵測到呢種語言嘅聲線，會用系統預設聲試讀；可檢查裝置語言設定。",
speechUnsupported:"呢部裝置／瀏覽器唔支援朗讀，可請家長讀出或用其他裝置。",
speechNoVoices:"偵測唔到任何聲線，朗讀未有開始。請檢查裝置語音設定／靜音掣，或請家長讀出。",speechError:"朗讀出錯，請檢查靜音掣同音量，再撳一次。",
speechCheck:"聲音檢查：廣東話／普通話／英文聲線",
monthly:"家長月報",copyMonthly:"複製月報",printMonthly:"列印月報",
classPack:"教師班級包",classPackNote:"一鍵生成全班派卷碼組＋答案冊＋投屏清單，唔收集學生資料。",
makeClassPack:"生成班級包",answerSheet:"答案冊",projectChecklist:"投屏清單",
offlinePack:"離線包狀態",prepareOffline:"準備離線包（下載齊核心檔案）",
offlineReady:"離線包齊全，核心功能可斷網用",offlineMissing:"離線包未齊",
offlineNote16:"首次開啟需要網絡；外部學習資源連結本身需要網絡。",
listenQuiz:"聆聽理解",listenPlay:"聽句子，揀答案",dictSentence:"句子默書",
noteLife:"生活例子",noteContrast:"常見錯誤對照",noteVocab:"重點詞彙（繁／簡／英）",
wrongWay:"容易錯",rightWay:"正確做法",gameLevel:"難度",gameHint16:"提示",
games3Note:"每科三款原創小遊戲，難度分層，唔限時唔排名唔扣星",
resMore16:"新增核實資源（2026-12-21 實測）"},
hans:{speechTest:"测试朗读",speechStop:"停止朗读",speechReady:"朗读准备中…",
speechSpeaking:"朗读中",speechDone:"朗读完成",speechStopped:"已停止朗读",
speechNoVoice:"未侦测到这种语言的声线，会用系统预设声试读；可检查装置语言设定。",
speechUnsupported:"这部装置／浏览器不支持朗读，可请家长读出或用其他装置。",
speechNoVoices:"侦测不到任何声线，朗读未有开始。请检查装置语音设定／静音键，或请家长读出。",speechError:"朗读出错，请检查静音键和音量，再按一次。",
speechCheck:"声音检查：广东话／普通话／英文声线",
monthly:"家长月报",copyMonthly:"复制月报",printMonthly:"打印月报",
classPack:"教师班级包",classPackNote:"一键生成全班派卷码组＋答案册＋投屏清单，不收集学生资料。",
makeClassPack:"生成班级包",answerSheet:"答案册",projectChecklist:"投屏清单",
offlinePack:"离线包状态",prepareOffline:"准备离线包（下载齐核心档案）",
offlineReady:"离线包齐全，核心功能可断网用",offlineMissing:"离线包未齐",
offlineNote16:"首次开启需要网络；外部学习资源连结本身需要网络。",
listenQuiz:"聆听理解",listenPlay:"听句子，选答案",dictSentence:"句子默书",
noteLife:"生活例子",noteContrast:"常见错误对照",noteVocab:"重点词汇（繁／简／英）",
wrongWay:"容易错",rightWay:"正确做法",gameLevel:"难度",gameHint16:"提示",
games3Note:"每科三款原创小游戏，难度分层，不限时不排名不扣星",
resMore16:"新增核实资源（2026-12-21 实测）"},
en:{speechTest:"Test read-aloud",speechStop:"Stop reading",speechReady:"Preparing to read…",
speechSpeaking:"Reading",speechDone:"Reading finished",speechStopped:"Reading stopped",
speechNoVoice:"No voice found for this language; the system default voice will be tried. Check device language settings.",
speechUnsupported:"This device/browser does not support read-aloud. Ask a parent to read it, or try another device.",
speechNoVoices:"No voices detected — reading did not start. Check device speech settings / silent switch, or ask a parent to read it.",speechError:"Read-aloud error. Check the silent switch and volume, then tap again.",
speechCheck:"Sound check: Cantonese / Putonghua / English voices",
monthly:"Parent monthly report",copyMonthly:"Copy monthly report",printMonthly:"Print monthly report",
classPack:"Teacher class pack",classPackNote:"One tap: class worksheet codes + answer sheet + projection checklist. No student data collected.",
makeClassPack:"Make class pack",answerSheet:"Answer sheet",projectChecklist:"Projection checklist",
offlinePack:"Offline pack status",prepareOffline:"Prepare offline pack (download core files)",
offlineReady:"Offline pack complete — core features work offline",offlineMissing:"Offline pack incomplete",
offlineNote16:"First open needs network; external resource links themselves need network.",
listenQuiz:"Listening comprehension",listenPlay:"Listen to the sentence and choose",dictSentence:"Sentence dictation",
noteLife:"Everyday example",noteContrast:"Common-mistake contrast",noteVocab:"Key vocabulary (Trad/Simp/EN)",
wrongWay:"Easy mistake",rightWay:"Correct way",gameLevel:"Level",gameHint16:"Hint",
games3Note:"Three original games per subject, layered levels, no timer, no ranking, no star loss",
resMore16:"Newly verified resources (checked 2026-12-21)"}};
if(typeof I18N!=="undefined")for(const l in I18N7)Object.assign(I18N[l],I18N7[l]);
if(typeof module!=="undefined")module.exports={splitSentences16,pickVoice16,
createSpeechEngine16,monthTrend16,monthlyReportText16,CLASS_TYPES16,classPack16,
answerSheetText16,OFFLINE_ASSETS16,offlineStatus16,I18N7};

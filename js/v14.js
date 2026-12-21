/* v1.4.0 content-depth batch: pure logic (Node-testable) + i18n.
Typed questions, quests, mistake-book graduation, feedback format,
lazy-load manifest. Original content lives in data14-*.js (lazy). */
const QTYPES14=["mc","fill","match","order","pic","short","mixed"];
/* short-answer local keyword check (NOT AI marking) */
function checkShort(input,keywords){
const s=String(input||"").toLowerCase().replace(/\s+/g,"");
if(!s)return{ok:false,hits:[]};
const hits=(keywords||[]).filter(k=>s.includes(String(k).toLowerCase().replace(/\s+/g,"")));
return{ok:hits.length>0,hits};
}
function checkOrder(picked,correct){
return Array.isArray(picked)&&Array.isArray(correct)&&picked.length===correct.length
&&picked.every((x,i)=>x===correct[i]);
}
/* Build typed questions. bank/typed injected for Node testing.
genWorksheet (core.js) handles mc/fill/match; this adds order/pic/short/mixed. */
function genTyped({subject,grade=3,diff=2,count=10,type="mixed",seed="PQ",bank,typed,genBase}={}){
const r=(typeof rng!=="undefined")?rng(seed+subject+grade+diff+type+"v14"):Math.random;
const sh=(typeof shuffle!=="undefined")?a=>shuffle(a,r):a=>[...a];
const T=(typed&&typed[subject])||{order:[],pic:[],short:[]};
const mkOrder=it=>({type:"order",q:it[0],items:sh(it[1]),answer:it[1].join(" → "),correct:[...it[1]],explain:it[2],options:null});
const mkPic=it=>({type:"pic",q:it[0],svg:it[1],answer:it[2],options:sh(it[3]),explain:it[4]});
const mkShort=it=>({type:"short",q:it[0],keywords:it[1],answer:it[2],explain:it[3],options:null});
const pools={order:(T.order||[]).map(mkOrder),pic:(T.pic||[]).map(mkPic),short:(T.short||[]).map(mkShort)};
const base=t=>genBase?genBase({subject,grade,diff,count:1,type:t,seed:seed+"-"+t+"-"+Math.floor(r()*1e9),bank})
.map(q=>({...q,type:t})):[];
if(type==="order"||type==="pic"||type==="short"){
const pool=pools[type];if(!pool.length)return base("mc");
const out=[];let items=sh(pool);
for(let i=0;i<count;i++){if(i>0&&i%items.length===0)items=sh(pool);
const q=items[i%items.length];
out.push(q.type==="order"?{...q,items:sh(q.correct)}:{...q,options:q.options?sh(q.options):null});}
return out;
}
if(type==="mc"||type==="fill"||type==="match")
return genBase?genBase({subject,grade,diff,count,type,seed,bank}).map(q=>({...q,type})):[];
/* mixed: rotate through all six types */
const cycle=["mc","fill","order","pic","match","short"];
const out=[];
for(let i=0;i<count;i++){
const t=cycle[i%cycle.length];
if(pools[t]&&pools[t].length){
const q=pools[t][Math.floor(r()*pools[t].length)];
out.push(q.type==="order"?{...q,items:sh(q.correct)}:{...q,options:q.options?sh(q.options):null});
}else{
const b=base(t==="order"||t==="pic"||t==="short"?"mc":t);
if(b.length)out.push(b[0]);
}
}
return out;
}
/* grade notes helpers */
function notesForGrade(notes14,subject,grade){
return((notes14&&notes14[subject])||[]).filter(n=>n[0]===grade);
}
function totalNotes(notes,notes14){
let n=0;for(const k in(notes||{}))n+=notes[k].length;
for(const k in(notes14||{}))n+=notes14[k].length;
return n;
}
/* quests: progress + badge (only rises, no ranking, no timer) */
function questProgress(quest,doneMap){
const done=(quest.tasks||[]).filter((_,i)=>doneMap&&doneMap[quest.id+"_"+i]).length;
return{done,total:(quest.tasks||[]).length,complete:done===(quest.tasks||[]).length&&done>0};
}
/* mistake book: schedule + graduation (2 correct in a row graduates) */
function mistakeNext(meta,correct,today){
const m={due:"",streak:0,graduated:false,...(meta||{})};
const d=today?new Date(today):new Date();
if(correct){m.streak=(m.streak||0)+1;
if(m.streak>=2){m.graduated=true;m.due="";return m}
d.setDate(d.getDate()+1);
}else{m.streak=0;d.setDate(d.getDate()+1)}
m.due=d.toISOString().slice(0,10);return m;
}
function mistakeDue(meta,today){
if(!meta||meta.graduated)return false;
if(!meta.due)return true;
return meta.due<=(today||new Date().toISOString().slice(0,10));
}
/* content feedback format (copy only, never auto-sent) */
function feedbackText({subject="",grade="",item="",issue=""}={}){
return["",
"科目："+subject,"年級：P"+grade,"筆記／題目："+item,
"發現問題："+(issue||"（請填寫：邊度唔啱／建議點改）"),
"（此回饋由家長／教師自行複製傳送，程式唔會自動傳送任何資料）"].join("\n");
}
/* lazy-load manifest: heavy data + QR load on demand, not first screen */
const LAZY14={
data:["js/data14-notes.js","js/data14-content.js"],
qr:["js/vendor-qrcode.js"],
needsData:["subject","search","readalong","quests","mistakes","project","parent"],
needsQr:["classcode"]};
function lazyFor(view){
const out=[];
if(LAZY14.needsData.includes(view))out.push(...LAZY14.data);
if(LAZY14.needsQr.includes(view))out.push(...LAZY14.qr);
return out;
}
/* WCAG audit checklist (mirrors docs/wcag-audit.md) */
const WCAG14=[
["1.1.1","非文字內容","圖解/吉祥物/QR有aria-label或title；裝飾圖aria-hidden","pass"],
["1.3.1","資訊與關係","標題層級、label綁定、tablist角色","pass"],
["1.4.3","對比（最低）","三主題+科目色對比≥4.5（v1.3驗證，v1.4新增色再驗）","pass"],
["1.4.10","重排","390px無橫向溢出（截圖驗證）","pass"],
["1.4.11","非文字對比","按鈕邊框/焦點框對比","pass"],
["2.1.1","鍵盤","全部功能鍵盤可達；投屏模式方向鍵","pass"],
["2.4.1","跳過區塊","skip link跳到主要內容","pass"],
["2.4.3","焦點次序","DOM次序即閱讀次序；modal開啟聚焦","pass"],
["2.4.7","焦點可見","focus-visible 4px外框","pass"],
["2.5.3","標籤與名稱","可見文字與aria-label一致","pass"],
["2.5.8","目標尺寸","主要按鈕≥56px（WCAG2.2 AA要求≥24px）","pass"],
["3.3.1","錯誤識別","派卷碼錯誤有文字提示唔淨靠顏色","pass"],
["4.1.3","狀態訊息","aria-live回饋區","pass"],
["真機","螢幕閱讀器實測","VoiceOver/TalkBack未真機驗","unverified"]];
/* i18n v1.4 */
const I18N5={
hant:{qtypeOrder:"排序題",qtypePic:"看圖答題",qtypeShort:"短答題",qtypeMixed:"混合題型",
orderHint:"按次序撳選項排好，撳錯可重排。",orderReset:"重排",shortHint:"答一句就得，本機關鍵詞檢查，唔係 AI 評分。",
gradeNotes:"本年級筆記",scopeTag:"課程範疇",readalong:"朗讀跟讀",readalongNote:"逐句朗讀，跟住讀錄低自己把聲回放。錄音只存裝置、可即刪，唔上傳、唔評分。",
listenSentence:"聽呢句",recordStart:"開始錄音",recordStop:"停止錄音",recordPlay:"回放我把聲",recordDelete:"刪除錄音",
micDenied:"未能使用咪高峰：請檢查瀏覽器權限，或者只聽朗讀跟住讀，唔錄音都得。",
showJyutping:"顯示粵拼",showPinyin:"顯示拼音",showMeaning:"顯示中文意思",
quests:"跨科專題探險",questBadge:"探險徽章",questDone:"完成呢個任務",questComplete:"專題完成，徽章到手！",
mistakes:"錯題本",mistakePractice:"同類練習",mistakeGraduate:"掌握畢業",mistakeDue:"今日重做",mistakeEmpty:"錯題本暫時空空，做工作紙答錯嘅題會入嚟慢慢練。",
project:"課堂投屏",projectNote:"大字逐題出，撳揭示答案。唔收集學生資料。",
revealAns:"揭示答案",nextQ:"下一題",prevQ:"上一題",
parentGuides:"家長引導卡",feedbackBtn:"內容校對回饋",feedbackCopy:"複製回饋格式",
feedbackNote:"複製後自行傳送，程式唔會自動傳送任何資料，唔使開帳戶。",
subjectPack:"本科技能列印包",loadingData:"載入內容中…",wcagTitle:"無障礙審核（WCAG 2.2 AA）"},
hans:{qtypeOrder:"排序题",qtypePic:"看图答题",qtypeShort:"短答题",qtypeMixed:"混合题型",
orderHint:"按次序按选项排好，按错可重排。",orderReset:"重排",shortHint:"答一句就可以，本机关键词检查，不是 AI 评分。",
gradeNotes:"本年级笔记",scopeTag:"课程范畴",readalong:"朗读跟读",readalongNote:"逐句朗读，跟着读录下自己的声音回放。录音只存设备、可即删，不上传、不评分。",
listenSentence:"听这句",recordStart:"开始录音",recordStop:"停止录音",recordPlay:"回放我的声音",recordDelete:"删除录音",
micDenied:"未能使用麦克风：请检查浏览器权限，或者只听朗读跟着读，不录音也可以。",
showJyutping:"显示粤拼",showPinyin:"显示拼音",showMeaning:"显示中文意思",
quests:"跨科专题探险",questBadge:"探险徽章",questDone:"完成这个任务",questComplete:"专题完成，徽章到手！",
mistakes:"错题本",mistakePractice:"同类练习",mistakeGraduate:"掌握毕业",mistakeDue:"今日重做",mistakeEmpty:"错题本暂时空空，做工作纸答错的题会进来慢慢练。",
project:"课堂投屏",projectNote:"大字逐题出，按揭示答案。不收集学生资料。",
revealAns:"揭示答案",nextQ:"下一题",prevQ:"上一题",
parentGuides:"家长引导卡",feedbackBtn:"内容校对反馈",feedbackCopy:"复制反馈格式",
feedbackNote:"复制后自行传送，程式不会自动传送任何资料，不用开账户。",
subjectPack:"本科打印包",loadingData:"载入内容中…",wcagTitle:"无障碍审核（WCAG 2.2 AA）"},
en:{qtypeOrder:"Ordering",qtypePic:"Picture question",qtypeShort:"Short answer",qtypeMixed:"Mixed types",
orderHint:"Tap the items in order. You can reset and try again.",orderReset:"Reset order",shortHint:"One sentence is enough. Local keyword check — not AI marking.",
gradeNotes:"Notes for this grade",scopeTag:"Curriculum strand",readalong:"Read-along",readalongNote:"Listen sentence by sentence, then record yourself and play it back. Recordings stay on this device, can be deleted at once, never uploaded, never scored.",
listenSentence:"Listen",recordStart:"Start recording",recordStop:"Stop recording",recordPlay:"Play my voice",recordDelete:"Delete recording",
micDenied:"Microphone unavailable: check browser permission, or just listen and read along without recording.",
showJyutping:"Show Jyutping",showPinyin:"Show Pinyin",showMeaning:"Show Chinese meaning",
quests:"Cross-subject quests",questBadge:"Quest badge",questDone:"Mark task done",questComplete:"Quest complete — badge earned!",
mistakes:"Mistake book",mistakePractice:"Similar practice",mistakeGraduate:"Mastered — graduated",mistakeDue:"Retry today",mistakeEmpty:"Your mistake book is empty for now. Questions you miss in worksheets will come here for gentle practice.",
project:"Classroom projection",projectNote:"Big text, one question at a time, tap to reveal the answer. No student data collected.",
revealAns:"Reveal answer",nextQ:"Next",prevQ:"Previous",
parentGuides:"Parent guide cards",feedbackBtn:"Content feedback",feedbackCopy:"Copy feedback format",
feedbackNote:"Copy and send it yourself — the app never sends anything automatically. No account needed.",
subjectPack:"Print pack for this subject",loadingData:"Loading content…",wcagTitle:"Accessibility audit (WCAG 2.2 AA)"}};
if(typeof I18N!=="undefined")for(const l in I18N5)Object.assign(I18N[l],I18N5[l]);
if(typeof module!=="undefined")module.exports={QTYPES14,checkShort,checkOrder,genTyped,notesForGrade,totalNotes,questProgress,mistakeNext,mistakeDue,feedbackText,LAZY14,lazyFor,WCAG14,I18N5};

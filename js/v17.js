/* v1.7.0 curriculum matrix logic: EDB strand grid, coverage, strand game
   question generation from notes, i18n. Original content; strand names
   follow EDB curriculum frameworks (see docs/curriculum-gap-audit.md).
   Not official EDB endorsement. */
const STRANDS17={
chi:["聆聽","說話","閱讀","寫作","語文知識","文學","中華文化","品德情意","思維"],
eng:["Listening","Speaking","Reading","Writing","Grammar and Vocabulary"],
math:["數","度量","圖形與空間","數據處理","代數"],
sci:["生命與環境","物質、能量和變化","地球與太空","科學、科技、工程與社會"],
hum:["健康與生活","環境與生活","理財與經濟","社會與公民","國家與我","世界與我"],
gs:["健康與生活","人與環境","社會與公民","科技與生活","國家與世界"],
pth:["聆聽","說話","朗讀","拼寫"],
mus:["演奏","聆聽","創作"],
art:["視覺藝術創作","視覺藝術評賞"],
pe:["體育技能","體適能","運動安全"],
stem:["編程","資訊素養","設計與科技"]};
/* band notes (NOTES, 6/subject) strand by index */
const BAND_STRAND17={
chi:["語文知識","語文知識","閱讀","文學","寫作","文學"],
eng:["Reading","Grammar and Vocabulary","Grammar and Vocabulary","Grammar and Vocabulary","Grammar and Vocabulary","Writing"],
math:["數","數","數","數","數","度量"],
sci:["生命與環境","生命與環境","科學、科技、工程與社會","物質、能量和變化","物質、能量和變化","生命與環境"],
hum:["健康與生活","社會與公民","社會與公民","理財與經濟","國家與我","世界與我"],
gs:["健康與生活","社會與公民","人與環境","人與環境","科技與生活","國家與世界"],
pth:["拼寫","拼寫","拼寫","說話","拼寫","朗讀"],
mus:["演奏","聆聽","演奏","聆聽","聆聽","創作"],
art:["視覺藝術創作","視覺藝術創作","視覺藝術創作","視覺藝術創作","視覺藝術創作","視覺藝術評賞"],
pe:["體適能","體育技能","體適能","體育技能","運動安全","體適能"],
stem:["資訊素養","資訊素養","編程","編程","資訊素養","資訊素養"]};
const STRAND_ALIAS17={"物質與能量":"物質、能量和變化","科學與工程":"科學、科技、工程與社會",
"國家與世界":"國家與我","環境與可持續發展":"環境與生活","拼音":"拼寫",
"Grammar":"Grammar and Vocabulary"};
function strandNorm17(s,sub){if(sub==="gs"&&s==="國家與世界")return s;return STRAND_ALIAS17[s]||s}
function bandGrades17(band){return band==="P1-2"?[1,2]:band==="P3-4"?[3,4]:[5,6]}
/* notes: {band:NOTES, grade14:NOTES14, grade17:NOTES17} -> matrix cells */
function curriculumMatrix17(notes){
 const cells=[];
 for(const sub in STRANDS17)for(let g=1;g<=6;g++)for(const strand of STRANDS17[sub]){
  const old=[],fresh=[];
  (notes.band[sub]||[]).forEach((n,i)=>{
   if(BAND_STRAND17[sub][i]===strand&&bandGrades17(n[0]).includes(g))
    old.push({title:n[1],src:"band"})});
  (notes.grade14[sub]||[]).forEach(n=>{
   if(n[0]===g&&strandNorm17(n[8],sub)===strand)old.push({title:n[1],src:"grade"})});
  (notes.grade17[sub]||[]).forEach(n=>{
   if(n[0]===g&&strandNorm17(n[8],sub)===strand)fresh.push({title:n[1],src:"v17"})});
  cells.push({sub,grade:g,strand,old,fresh,
   status:old.length?"existing":fresh.length?"new":"missing",
   noteCount:old.length+fresh.length});
 }
 return cells;
}
function coverage17(cells){
 const total=cells.length;
 const withNotes=cells.filter(c=>c.noteCount>0).length;
 const existing=cells.filter(c=>c.status==="existing").length;
 const fresh=cells.filter(c=>c.status==="new").length;
 const missing=cells.filter(c=>c.status==="missing");
 const bySub={};
 for(const c of cells){bySub[c.sub]=bySub[c.sub]||{total:0,covered:0,missing:[]};
  bySub[c.sub].total++;if(c.noteCount>0)bySub[c.sub].covered++;
  else bySub[c.sub].missing.push("P"+c.grade+" "+c.strand)}
 return{total,withNotes,existing,fresh,missing:missing.length,
  pct:total?Math.round(withNotes/total*1000)/10:0,bySub,
  /* flashcards + strand game are generated from notes in the cell;
     worksheet exists per subject/grade for every cell */
  flashCells:withNotes,gameCells:withNotes,worksheetCells:total};
}
/* strand mini-game: questions from the cell's notes self-tests,
   distractors from other notes of same subject. SEN: no timer/score. */
function strandGame17(cellNotes,poolNotes,seed){
 const qs=cellNotes.filter(n=>n.selfQ&&n.selfA);
 if(!qs.length)return[];
 let s=0;const str=String(seed||"strand");
 for(const ch of str)s=(s*31+ch.charCodeAt(0))>>>0;
 const rnd=()=>{s=(s*1103515245+12345)>>>0;return s/4294967296};
 const answers=[...new Set(poolNotes.map(n=>n.selfA).filter(Boolean))];
 return qs.map(n=>{
  const wrong=answers.filter(a=>a!==n.selfA);
  const opts=[n.selfA];
  while(opts.length<Math.min(3,answers.length)&&wrong.length){
   const i=Math.floor(rnd()*wrong.length);opts.push(wrong.splice(i,1)[0])}
  for(let i=opts.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));
   [opts[i],opts[j]]=[opts[j],opts[i]]}
  return{q:n.selfQ,options:opts,answer:n.selfA,hint:n.memory||n.points||"",
   title:n.title};
 });
}
function cellNotes17(notes,sub,grade,strand){
 const out=[];
 (notes.band[sub]||[]).forEach((n,i)=>{
  if(BAND_STRAND17[sub][i]===strand&&bandGrades17(n[0]).includes(grade))
   out.push({title:n[1],points:n[2],memory:n[5],selfQ:n[6],selfA:n[7]})});
 for(const src of[notes.grade14,notes.grade17])
  (src[sub]||[]).forEach(n=>{
   if(n[0]===grade&&strandNorm17(n[8],sub)===strand)
    out.push({title:n[1],points:n[2],memory:n[5],selfQ:n[6],selfA:n[7]})});
 return out;
}
function subjectPool17(notes,sub){
 const out=[];
 (notes.band[sub]||[]).forEach(n=>out.push({selfA:n[7]}));
 for(const src of[notes.grade14,notes.grade17])
  (src[sub]||[]).forEach(n=>out.push({selfA:n[7]}));
 return out;
}
const I18N17={
hant:{curriculum:"課程對照",currTitle:"完整課程對照矩陣",
currNote:"按教育局課程架構學習範疇整理，內容原創；唔係教育局官方認可，唔保證成績。每格：📒筆記 🃏溫習卡 🎮小遊戲 📝工作紙。",
currExisting:"已有",currNew:"今批補",currMissing:"仍欠（排隊補）",
currCoverage:"覆蓋率",currCells:"範疇格",currFlashAll:"加入溫習卡（1/3/7日重溫）",
currPlay:"範疇小遊戲",currNotes:"睇筆記",currWorksheet:"做工作紙",
booster:"加強資源卡",strandGame:"範疇挑戰小遊戲",
strandGameNote:"題目由呢格筆記自測生成，唔限時、唔扣星，答錯有提示再試。",
currQueue:"仍欠清單（下一批自動續補）"},
hans:{curriculum:"课程对照",currTitle:"完整课程对照矩阵",
currNote:"按教育局课程架构学习范畴整理，内容原创；不是教育局官方认可，不保证成绩。每格：📒笔记 🃏温习卡 🎮小游戏 📝工作纸。",
currExisting:"已有",currNew:"今批补",currMissing:"仍欠（排队补）",
currCoverage:"覆盖率",currCells:"范畴格",currFlashAll:"加入温习卡（1/3/7日重温）",
currPlay:"范畴小游戏",currNotes:"看笔记",currWorksheet:"做工作纸",
booster:"加强资源卡",strandGame:"范畴挑战小游戏",
strandGameNote:"题目由这格笔记自测生成，不限时、不扣星，答错有提示再试。",
currQueue:"仍欠清单（下一批自动续补）"},
en:{curriculum:"Curriculum Map",currTitle:"Full Curriculum Matrix",
currNote:"Organised by EDB curriculum strands with original content. Not an official EDB endorsement and no grade guarantee. Each cell: 📒 notes 🃏 flashcards 🎮 mini-game 📝 worksheet.",
currExisting:"Existing",currNew:"Added now",currMissing:"Still missing (queued)",
currCoverage:"Coverage",currCells:"strand cells",currFlashAll:"Add flashcards (1/3/7-day review)",
currPlay:"Strand mini-game",currNotes:"View notes",currWorksheet:"Worksheet",
booster:"Booster resource card",strandGame:"Strand challenge game",
strandGameNote:"Questions are generated from this cell's note checks. No timer, no star deduction; wrong answers get a hint and another try.",
currQueue:"Still missing (queued for next batch)"}};
if(typeof I18N!=="undefined")for(const l in I18N17)Object.assign(I18N[l],I18N17[l]);
if(typeof module!=="undefined")module.exports={STRANDS17,BAND_STRAND17,
 strandNorm17,curriculumMatrix17,coverage17,strandGame17,cellNotes17,
 subjectPool17,I18N17};

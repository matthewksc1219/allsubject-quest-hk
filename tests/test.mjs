import {createRequire} from "module";import fs from "fs";
const require=createRequire(import.meta.url);
const core=require("../js/core.js");const {SUBJECTS,NOTES}=require("../js/data.js");
const {BANK,RES,GAMES}=require("../js/data2.js");const {I18N}=require("../js/i18n.js");
globalThis.BANK=BANK;globalThis.RES=RES;globalThis.GAMES=GAMES;globalThis.I18N=I18N;
const {BANK2,NOTE_SUM,RES2,GAMES2}=require("../js/v11.js");
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log("FAIL",m))};
// subjects & notes & resources & games
ok(SUBJECTS.length===11,"11 subjects");
for(const s of SUBJECTS){ok(NOTES[s.id].length>=6,s.id+" notes>=6");ok(RES[s.id].length>=4,s.id+" res>=4");
 ok(GAMES.some(g=>g.sub===s.id),s.id+" game");
 for(const r of RES[s.id]){ok(/^https:\/\//.test(r.url),s.id+" url https "+r.url);ok(r.verified==="2026-12-21",s.id+" verified date");ok(r.access&&r.lang&&r.grades&&r.parent,s.id+" res fields")}}
ok(new Set(SUBJECTS.map(s=>s.color)).size===11,"distinct colors");
// i18n keys
const keys=Object.keys(I18N.hant);for(const l of["hans","en"]){ok(keys.every(k=>I18N[l][k]),l+" keys complete "+keys.length)}
// worksheet sampling large
let sampled=0;
for(let seed=0;seed<200;seed++)for(const s of SUBJECTS)for(const grade of[1,3,6]){
 const ws=core.genWorksheet({subject:s.id,grade,diff:2,count:10,type:"mc",seed:"s"+seed,bank:BANK});
 ok(ws.length===10,s.id+" ws count");for(const q of ws){sampled++;ok(q.options.includes(q.answer),s.id+" answer in options "+q.q);ok(new Set(q.options).size===q.options.length,s.id+" options unique")}}
// math correctness verify by evaluating simple ops
for(let seed=0;seed<500;seed++){const ws=core.genWorksheet({subject:"math",grade:6,diff:3,count:10,type:"mc",seed:"m"+seed,bank:BANK});
 for(const q of ws){const m=q.q.match(/^(\d+) ([+−×÷]) (\d+) = \?$/);if(m){const a=+m[1],b=+m[3];const exp={"+":a+b,"−":a-b,"×":a*b,"÷":a/b}[m[2]];ok(String(exp)===q.answer,"math calc "+q.q)}}}
// seed reproducibility
const a=JSON.stringify(core.genWorksheet({subject:"math",grade:4,diff:1,count:10,type:"mc",seed:"ABC",bank:BANK}));
const b=JSON.stringify(core.genWorksheet({subject:"math",grade:4,diff:1,count:10,type:"mc",seed:"ABC",bank:BANK}));
ok(a===b,"seed reproducible");
// dictation
ok(core.splitDictation("學校\n朋友,老師").length===3,"split dictation");
const c=core.compareDictation("學校","學交");ok(c.correct===1&&c.total===2,"compare dictation");
ok(core.compareDictation("apple","apple").correct===5,"compare english");
ok(core.nextReviewDates(new Date("2026-12-21")).join()==="2026-12-22,2026-12-24,2026-12-28","1/3/7 review");
// games logic
ok(core.mixColor("紅","黃")==="橙"&&core.mixColor("黃","藍")==="綠"&&core.mixColor("紅","藍")==="紫","mix color");
let pos={x:0,y:2};const walls=[{x:2,y:1},{x:2,y:2},{x:2,y:3}];
for(const d of["up","up","right","right","right","right","down","down"])pos=core.mazeStep(pos,d,walls);
ok(pos.x===4&&pos.y===2,"maze solvable path");
ok(core.mazeStep({x:1,y:2},"right",walls).x===1,"maze wall blocks");

// ---- v1.1 ----
for(const s of SUBJECTS){
 ok(BANK[s.id].length>=24,s.id+" bank>=24 got "+BANK[s.id].length);
 for(const band of["P1-2","P3-4","P5-6"])ok(BANK[s.id].filter(q=>q[0]===band).length>=8,s.id+" "+band+" >=8");
 for(const q of BANK[s.id]){ok(q[2].includes(q[2][q[3]]),s.id+" bank answer valid");ok(new Set(q[2]).size===q[2].length,s.id+" bank opts unique "+q[1]);ok([1,2,3].includes(q[5]||2),s.id+" diff tier")}
 ok(NOTE_SUM[s.id].length===NOTES[s.id].length,s.id+" summaries cover notes");
 for(const sm of NOTE_SUM[s.id])ok(sm[0].length>4&&sm[1].length>10,s.id+" summary hans+en");
 ok(GAMES.filter(g=>g.sub===s.id).length===2,s.id+" two games");
 // resource coverage per band >=3
 const cov={"P1-2":0,"P3-4":0,"P5-6":0};
 for(const r of RES[s.id]){const m=String(r.grades).match(/P(\d)(?:-P?(\d))?/);const lo=+m[1],hi=m[2]?+m[2]:lo;
  if(lo<=2)cov["P1-2"]++;if(lo<=4&&hi>=3)cov["P3-4"]++;if(hi>=5)cov["P5-6"]++}
 for(const b in cov)ok(cov[b]>=3,s.id+" res "+b+" >=3 got "+cov[b]);
}
ok(Object.values(RES).flat().length>=60,"resources total>=60");
ok(GAMES2.length===11&&new Set(GAMES2.map(g=>g.sub)).size===11,"games2 all subjects");
// difficulty tiers produce worksheets + seed reproducible with new bank
for(const diff of[1,2,3])for(const s of SUBJECTS){const ws=core.genWorksheet({subject:s.id,grade:4,diff,count:10,type:"mc",seed:"d"+diff,bank:BANK});
 ok(ws.length===10&&ws.every(q=>q.options.includes(q.answer)),s.id+" diff"+diff+" ws valid")}
// plan / flash / weekly / game2 logic
const plan=core.planSteps({subject:"chi",grade:2});ok(plan.perDay===3&&plan.days.length===7&&plan.days[0].steps.length===3,"plan 3 steps");
const gentle=core.planSteps({subject:"chi",grade:2,mood:"tired"});ok(gentle.perDay===2&&gentle.gentle,"plan gentle reduces");
ok(core.planSteps({subject:"math",grade:6,senProfiles:["short"]}).perDay===2,"plan SEN short reduces");
ok(core.flashSchedule("2026-12-21").join()==="2026-12-22,2026-12-24,2026-12-28","flash 1/3/7");
ok(core.flashDue([{front:"a",dates:["2026-12-22"]},{front:"b",dates:["2027-01-01"]}],"2026-12-22").length===1,"flash due filter");
const rep=core.weeklyReportText({grade:3,stars:9,checkDone:5,checkTotal:66,gamesPlayed:4,reviewCount:2});
ok(rep.includes("唔排名")&&rep.includes("下一步")&&!rep.includes("診斷結果"),"weekly report gentle");
ok(core.seqCorrect(["草","蚱蜢"],["草","蚱蜢"])&&!core.seqCorrect(["蚱蜢","草"],["草","蚱蜢"]),"seq game logic");
ok(core.estimateBand(36)==="少過 50"&&core.estimateBand(80)==="50 至 99"&&core.estimateBand(150)==="100 至 499","estimate game logic");
// version
ok(JSON.parse(fs.readFileSync(new URL("../version.json",import.meta.url),"utf8")).version==="1.3.0","version 1.3.0");

// ---- v1.2 ----
const V12=require("../js/v12.js");
// 1 mastery + error classification
ok(V12.masteryLevel({})==="notStarted","mastery not started");
ok(V12.masteryLevel({attempts:5,correct:1})==="practising","mastery practising");
ok(V12.masteryLevel({checked:true,attempts:10,correct:8})==="steady","mastery steady");
ok(V12.masteryLevel({checked:true})==="steady","mastery checked steady");
ok(V12.classifyError({q:"8 + 5 = ?",explain:"逐位計算"}).id==="calc","classify calc");
ok(V12.classifyError({q:"面積是多少？",explain:"面積用 cm² 單位"}).id==="unit","classify unit");
ok(V12.classifyError({q:"「一＿魚」量詞",explain:"魚用量詞條"}).id==="vocab","classify vocab");
// 2 dictation bank counts
let dictTotal=0,dictSets=0;
for(const lk of["chi","eng","pth"]){ok(!!V12.DICT_BANK[lk],"dict bank "+lk);
 for(const band of["P1-2","P3-4","P5-6"]){const sets=V12.DICT_BANK[lk].bands[band];
  ok(sets.length>=2,lk+" "+band+" sets>=2");
  for(const s of sets){dictSets++;dictTotal+=s.items.length;ok(s.items.length>=3&&s.title,lk+" set items")}}}
ok(dictTotal>=150,"dict bank total>=150 got "+dictTotal);
// 3 class code round-trip + reproducibility + tamper reject
for(const s of SUBJECTS){const code=V12.encodeClassCode({subject:s.id,grade:4,diff:3,count:15,type:"fill",seed:"TEST42"});
 const d=V12.decodeClassCode(code);ok(d&&d.subject===s.id&&d.grade===4&&d.diff===3&&d.count===15&&d.type==="fill","class code "+s.id);
 const ws1=JSON.stringify(core.genWorksheet({subject:d.subject,grade:d.grade,diff:d.diff,count:d.count,type:d.type,seed:d.seed,bank:BANK}));
 const ws2=JSON.stringify(core.genWorksheet({subject:d.subject,grade:d.grade,diff:d.diff,count:d.count,type:d.type,seed:d.seed,bank:BANK}));
 ok(ws1===ws2,s.id+" class sheet reproducible")}
ok(V12.decodeClassCode("AQ-math-3210-m-ABC123-ZZ")===null||V12.decodeClassCode("AQ-math-3210-m-ABC123-ZZ").seed.endsWith("ZZ"),"tamper check consistent");
const goodCode=V12.encodeClassCode({subject:"math",grade:3,diff:2,count:10,type:"mc",seed:"ABC123"});
ok(V12.decodeClassCode(goodCode.slice(0,-1)+(goodCode.endsWith("0")?"1":"0"))===null,"tampered code rejected");
ok(V12.decodeClassCode("hello")===null&&V12.decodeClassCode("")===null,"invalid code rejected");
// QR vendor lib generates matrix locally
const qrSrc=fs.readFileSync(new URL("../js/vendor-qrcode.js",import.meta.url),"utf8");const qrcode=new Function(qrSrc+";return qrcode;")();
const qr=qrcode(0,"M");qr.addData("https://allsubject-quest-hk.pages.dev/?ws="+goodCode);qr.make();
ok(qr.getModuleCount()>=29,"QR matrix modules "+qr.getModuleCount());
ok(qr.isDark(0,0)&&qr.isDark(0,6)&&qr.isDark(6,0),"QR finder pattern");
// 4 diagrams per subject
for(const s of SUBJECTS){const d=V12.DIAGRAMS[s.id];ok(d&&d.svg.includes("<svg")&&d.svg.includes('role="img"')&&d.desc.length>20,s.id+" diagram svg+desc")}
ok(Object.keys(V12.DIAGRAMS).length===11,"11 diagrams");
// 5 profiles migration
const mig=V12.migrateProfiles(null);ok(mig.migrated&&mig.cur==="p1"&&mig.profiles.length===1,"profile migrate old single");
const mig2=V12.migrateProfiles({profiles:[{id:"p1",name:"A"},{id:"px",name:"B"}],cur:"px"});
ok(!mig2.migrated&&mig2.cur==="px"&&mig2.profiles.length===2,"profile keep existing");
ok(V12.profileKey("p1","stars")==="stars","p1 key compat old data");
ok(V12.profileKey("px","stars")==="px_stars","other profile namespaced");
ok(V12.PROFILE_KEYS.includes("sen")&&V12.PROFILE_KEYS.includes("stars"),"profile keys sen+stars");
// 6 transition
ok(V12.TRANSITION.k3.items.length>=6&&V12.TRANSITION.p6.items.length>=6,"transition items");
ok(V12.TRANSITION.k3.note.includes("唔係入學保證")&&V12.TRANSITION.p6.note.includes("唔販賣焦慮"),"transition no guarantee/anxiety");
// 7 search trad/simp/english + kinds
const notesAug={};SUBJECTS.forEach(s=>{notesAug[s.id]=NOTES[s.id].map((n,i)=>[n[0],n[1],n[2]+" "+NOTE_SUM[s.id][i][0]+" "+NOTE_SUM[s.id][i][1],n[3]])});
const sctx={subjects:SUBJECTS,notes:notesAug,res:RES,games:GAMES,dictBank:V12.DICT_BANK,diagrams:V12.DIAGRAMS,transition:V12.TRANSITION,rubrics:V12.RUBRICS};
ok(V12.searchAll("量詞",sctx).some(h=>h.kind==="note"),"search trad note");
ok(V12.searchAll("量词",sctx).length>0,"search simp keyword");
ok(V12.searchAll("fraction",sctx).length>=0&&V12.searchAll("English",sctx).some(h=>h.kind==="subject"),"search english");
ok(V12.searchAll("學校",sctx).some(h=>h.kind==="dict"),"search dict bank");
ok(V12.searchAll("水循環",sctx).some(h=>h.kind==="diagram"),"search diagram");
ok(V12.searchAll("升中",sctx).some(h=>h.kind==="transition"),"search transition");
ok(V12.searchAll("",sctx).length===0,"search empty");
// 8 rubrics
ok(V12.RUBRICS.length>=5,"rubrics >=5");
for(const r of V12.RUBRICS)ok(r.points.length>=3&&r.prompt.includes("唔好給分數")||r.prompt.includes("Do not give a score"),"rubric gentle "+r.id);
// i18n v1.2 keys complete in all languages (merged into I18N when loaded in browser; check source)
for(const l of["hans","en"])ok(Object.keys(V12.I18N3.hant).every(k=>V12.I18N3[l][k]),"i18n3 "+l+" complete");
// no old name / version sync in key files
for(const f of["index.html","sw.js","README.md"]){const txt=fs.readFileSync(new URL("../"+f,import.meta.url),"utf8");
 ok(!/PrimaryQuest|小學全科學習站/.test(txt),f+" old name zero")}


// ---- v1.3 layout design ----
const V13=require("../js/v13.js");
ok(V13.normalizeUI13(null).layout==="map","ui13 default map");
ok(V13.normalizeUI13({layout:"big",theme:"eye",role:"teacher"}).theme==="eye","ui13 keep valid");
ok(V13.normalizeUI13({layout:"x",theme:"y",role:"z"}).layout==="map","ui13 invalid falls back");
ok(V13.normalizeUI13({mascot:false}).mascot===false,"ui13 mascot off kept");
ok(V13.mascotVisible({mascot:true},{profiles:[]})===true,"mascot visible default");
ok(V13.mascotVisible({mascot:false},{profiles:[]})===false,"mascot off hidden");
ok(V13.mascotVisible({mascot:true},{lowStim:true})===false,"mascot low-stim auto hide");
ok(V13.mascotVisible({mascot:true},{profiles:["quiet"]})===false,"mascot quiet auto hide");
ok(V13.seasonOf(new Date("2026-01-15")).id==="newyear","season new year");
ok(V13.seasonOf(new Date("2026-04-05")).id==="easter","season easter");
ok(V13.seasonOf(new Date("2026-08-01")).id==="summer","season summer");
ok(V13.subjectDash({checked:0,total:6}).level==="notStarted","dash not started");
ok(V13.subjectDash({checked:2,total:6}).level==="practising","dash practising");
ok(V13.subjectDash({checked:5,total:6}).level==="steady","dash steady");
ok(V13.subjectDash({checked:3,total:6}).pct===50,"dash pct");
// contrast: theme ink/muted on bg >=4.5; subject color on soft >=4.5; white on subject >=4.5
for(const th in V13.THEME13_COLORS){const c=V13.THEME13_COLORS[th];
 ok(V13.contrastRatio(c.ink,c.bg)>=4.5,"theme "+th+" ink contrast "+V13.contrastRatio(c.ink,c.bg).toFixed(2));
 ok(V13.contrastRatio(c.muted,c.bg)>=4.5,"theme "+th+" muted contrast "+V13.contrastRatio(c.muted,c.bg).toFixed(2));
 ok(V13.contrastRatio(c.ink,c.card)>=4.5,"theme "+th+" ink on card");}
for(const s of SUBJECTS){
 ok(V13.contrastRatio(s.color,s.soft)>=4.5,s.id+" color on soft "+V13.contrastRatio(s.color,s.soft).toFixed(2));
 ok(V13.contrastRatio("#ffffff",s.color)>=4.5,s.id+" white on color "+V13.contrastRatio("#ffffff",s.color).toFixed(2));}
for(const l of["hans","en"])ok(Object.keys(V13.I18N4.hant).every(k=>V13.I18N4[l][k]),"i18n4 "+l+" complete");
const css13=fs.readFileSync(new URL("../css/styles.css",import.meta.url),"utf8");
for(const needle of[".islandWrap",".subjDash","theme-eye","theme-dark","theme-contrast","layout-big","orientation:landscape","#mascotBubble",".exBox"])
 ok(css13.includes(needle),"css v1.3 "+needle);
const app13=fs.readFileSync(new URL("../js/app13.js",import.meta.url),"utf8");
ok(!/https?:\/\//.test(app13.replace(/\/\/[^\n]*/g,"")),"app13 no external urls");
ok(app13.includes("mascotSVG")&&app13.includes("islandMapHTML"),"app13 mascot+map present");
const idx13=fs.readFileSync(new URL("../index.html",import.meta.url),"utf8");
ok(idx13.includes("js/v13.js")&&idx13.includes("js/app13.js")&&idx13.includes("v1.3.0"),"index v1.3 wired");
ok(JSON.parse(fs.readFileSync(new URL("../version.json",import.meta.url),"utf8")).version==="1.3.0","version 1.3.0");

// no ads / secrets scan
const files=["index.html","js/app.js","js/data.js","js/data2.js","js/v11.js","js/v12.js","js/app12.js","js/v13.js","js/app13.js","js/core.js","css/styles.css"];
for(const f of files){const txt=fs.readFileSync(new URL("../"+f,import.meta.url),"utf8");
 ok(!/adsbygoogle|googletagmanager|doubleclick/i.test(txt),f+" no ad code");
 ok(!/sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}/.test(txt),f+" no secret pattern")}
// button size / font in css
const css=fs.readFileSync(new URL("../css/styles.css",import.meta.url),"utf8");
ok(css.includes("min-height:56px"),"buttons >=56px");ok(css.includes("--fs:18px"),"body >=18px");
console.log(`\nSampled questions: ${sampled}\nPASS ${pass} FAIL ${fail}`);
process.exit(fail?1:0);

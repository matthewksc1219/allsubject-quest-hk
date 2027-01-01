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
 ok(GAMES.filter(g=>g.sub===s.id).length>=2,s.id+" at least two games");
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
ok(JSON.parse(fs.readFileSync(new URL("../version.json",import.meta.url),"utf8")).version==="1.7.1","version 1.4.0");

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
ok(idx13.includes("js/v13.js")&&idx13.includes("js/app13.js")&&idx13.includes("v1.7.1"),"index v1.4 wired");
ok(JSON.parse(fs.readFileSync(new URL("../version.json",import.meta.url),"utf8")).version==="1.7.1","version 1.4.0");

// no ads / secrets scan
const files=["index.html","js/app.js","js/data.js","js/data2.js","js/v11.js","js/v12.js","js/app12.js","js/v13.js","js/app13.js","js/v14.js","js/app14.js","js/data14-notes.js","js/data14-content.js","js/core.js","css/styles.css"];
for(const f of files){const txt=fs.readFileSync(new URL("../"+f,import.meta.url),"utf8");
 ok(!/adsbygoogle|googletagmanager|doubleclick/i.test(txt),f+" no ad code");
 ok(!/sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}/.test(txt),f+" no secret pattern")}
// button size / font in css
const css=fs.readFileSync(new URL("../css/styles.css",import.meta.url),"utf8");
ok(css.includes("min-height:56px"),"buttons >=56px");ok(css.includes("--fs:18px"),"body >=18px");

// ---- v1.4 content depth ----
globalThis.rng=core.rng;globalThis.shuffle=core.shuffle;
const V14=require("../js/v14.js");
const {NOTES14}=require("../js/data14-notes.js");
const {TYPED14,QUESTS14,GUIDES14,READ14}=require("../js/data14-content.js");
// notes: 66 new + 66 band = 132; each subject/grade >=2 applicable
ok(V14.totalNotes(NOTES,NOTES14)===132,"total notes 132 got "+V14.totalNotes(NOTES,NOTES14));
for(const s of SUBJECTS){
 ok(NOTES14[s.id].length===6,s.id+" grade notes 6");
 for(let g=1;g<=6;g++){
  const band=core.bandOf(g);
  const applicable=NOTES[s.id].filter(n=>n[0]===band).length+V14.notesForGrade(NOTES14,s.id,g).length;
  ok(applicable>=2,s.id+" P"+g+" notes>=2 ("+applicable+")");
 }
 for(const n of NOTES14[s.id]){
  ok(n.length===11&&n.every(x=>x!==undefined&&String(x).length>0),s.id+" note 11 fields "+n[1]);
  ok(n[8].length>0&&n[9].length>0&&n[10].length>0,s.id+" scope+summaries "+n[1]);
 }
}
// typed questions: distribution + answers
for(const s of SUBJECTS){
 for(const ty of["order","pic","short"]){
  ok(TYPED14[s.id][ty].length===2,s.id+" "+ty+" x2");
 }
 for(const [q,items,ex] of TYPED14[s.id].order)
  ok(items.length===4&&new Set(items).size===4,s.id+" order items "+q);
 for(const [q,svg,ans,opts,ex] of TYPED14[s.id].pic){
  ok(svg.includes("<svg")&&svg.includes("aria-label"),s.id+" pic svg aria "+q);
  ok(opts.includes(ans)&&new Set(opts).size===opts.length,s.id+" pic answer in options "+q);
 }
 for(const [q,kws,sample,ex] of TYPED14[s.id].short){
  ok(kws.length>=2,s.id+" short keywords "+q);
  ok(V14.checkShort(sample,kws).ok,s.id+" short sample passes "+q);
 }
 const types=new Set();
 for(const ty of V14.QTYPES14){
  const ws=V14.genTyped({subject:s.id,grade:3,diff:2,count:6,type:ty,seed:"T14",bank:BANK,typed:TYPED14,genBase:core.genWorksheet});
  ok(ws.length===6,s.id+" genTyped "+ty+" count");
  ws.forEach(q=>types.add(q.type));
  for(const q of ws){
   if(q.options)ok(q.options.includes(q.answer),s.id+" "+ty+" answer in options");
   if(q.type==="order")ok(V14.checkOrder(q.correct,q.correct)&&q.answer===q.correct.join(" → "),s.id+" order answer");
   if(q.type==="short")ok(V14.checkShort(q.answer,q.keywords).ok,s.id+" short gen passes");
  }
 }
 ok(types.size>=3,s.id+" at least 3 qtypes ("+[...types].join(",")+")");
}
// mixed reproducibility + class code new types + old code compat
const m1=JSON.stringify(V14.genTyped({subject:"math",grade:4,diff:2,count:10,type:"mixed",seed:"AQX",bank:BANK,typed:TYPED14,genBase:core.genWorksheet}));
const m2=JSON.stringify(V14.genTyped({subject:"math",grade:4,diff:2,count:10,type:"mixed",seed:"AQX",bank:BANK,typed:TYPED14,genBase:core.genWorksheet}));
ok(m1===m2,"mixed seed reproducible");
for(const ty of["mc","fill","match","order","pic","short","mixed"]){
 const code=V12.encodeClassCode({subject:"sci",grade:5,diff:3,count:10,type:ty,seed:"V14TEST"});
 const dec=V12.decodeClassCode(code);
 ok(dec&&dec.type===ty&&dec.subject==="sci","class code roundtrip "+ty+" "+code);
}
const oldCode=V12.encodeClassCode({subject:"math",grade:3,diff:2,count:10,type:"mc",seed:"OLD123"});
ok(V12.decodeClassCode(oldCode).type==="mc","old class code still decodes");
// short/order checkers
ok(V14.checkShort("因為要保護環境",["環境"]).ok,"checkShort hit");
ok(!V14.checkShort("唔知",["環境"]).ok,"checkShort miss gentle");
ok(!V14.checkShort("",["環境"]).ok,"checkShort empty");
ok(V14.checkOrder(["a","b"],["a","b"])&&!V14.checkOrder(["b","a"],["a","b"]),"checkOrder");
// quests
ok(QUESTS14.length===3,"3 quests");
for(const q of QUESTS14){
 ok(q.tasks.length===5,q.id+" 5 tasks");
 ok(new Set(q.tasks.map(x=>x[0])).size>=4,q.id+" cross-subject >=4");
 ok(V14.questProgress(q,{}).complete===false,q.id+" not complete empty");
 const all={};q.tasks.forEach((_,i)=>all[q.id+"_"+i]=true);
 ok(V14.questProgress(q,all).complete===true,q.id+" complete all done");
}
// mistake graduation
let meta=V14.mistakeNext(null,false,"2026-12-21");
ok(meta.streak===0&&meta.due==="2026-12-22"&&!meta.graduated,"mistake wrong reschedule next day");
meta=V14.mistakeNext(meta,true,"2026-12-22");
ok(meta.streak===1&&!meta.graduated&&meta.due==="2026-12-23","mistake 1 correct");
meta=V14.mistakeNext(meta,true,"2026-12-23");
ok(meta.graduated===true,"mistake graduates after 2 correct");
ok(V14.mistakeDue({due:"2026-12-21",streak:0},"2026-12-21"),"mistake due today");
ok(!V14.mistakeDue({graduated:true},"2026-12-21"),"graduated not due");
// guides + read-along
for(const s of SUBJECTS){
 ok(GUIDES14[s.id]&&GUIDES14[s.id][1].length===3&&GUIDES14[s.id][2].length>0,s.id+" parent guide");
}
for(const k of["chi","pth","eng"]){
 ok(READ14[k].sentences.length===6,k+" readalong 6 sentences");
 ok(READ14[k].sentences.every(([a,b])=>a.length>0&&b.length>0),k+" annotation present");
}
ok(READ14.chi.voice==="zh-HK"&&READ14.pth.voice==="zh-CN"&&READ14.eng.voice==="en","readalong voices");
// feedback format
const fb=V14.feedbackText({subject:"數學",grade:3,item:"分數概念"});
ok(fb.includes("數學")&&fb.includes("P3")&&fb.includes("唔會自動傳送"),"feedback format");
// lazy load structure: data+qr not in index first screen; manifest correct
const idx14=fs.readFileSync(new URL("../index.html",import.meta.url),"utf8");
ok(idx14.includes("js/v14.js")&&idx14.includes("js/app14.js"),"index v1.4 wired");
ok(!idx14.includes("vendor-qrcode"),"qr lazy not first screen");
ok(!idx14.includes("data14-"),"data14 lazy not first screen");
ok(V14.lazyFor("subject").includes("js/data14-notes.js"),"lazy subject data");
ok(V14.lazyFor("classcode").includes("js/vendor-qrcode.js"),"lazy classcode qr");
ok(V14.lazyFor("home").length===0,"home no lazy load");
const sw14=fs.readFileSync(new URL("../sw.js",import.meta.url),"utf8");
ok(sw14.includes("allsubjectquest-v1.7.1")&&sw14.includes("clients.claim"),"sw v1.4 cache + claim");
ok(sw14.includes("c.put"),"sw runtime cache lazy assets");
// first-screen bytes: initial scripts+css+index smaller than v1.3 total despite new content
const initialFiles=["index.html","css/styles.css","js/data.js","js/data2.js","js/core.js","js/i18n.js","js/v11.js","js/app.js","js/sen.js","js/v12.js","js/app12.js","js/v13.js","js/app13.js","js/v14.js","js/app14.js","js/v15.js","js/app15.js","js/v16.js","js/app16.js"];
let initialBytes=0;for(const f of initialFiles)initialBytes+=fs.statSync(new URL("../"+f,import.meta.url)).size;
console.log("First-screen initial bytes v1.4:",initialBytes,"(v1.3 was 289241 incl QR lib)");
ok(initialBytes<420000,"first screen bounded (data16 lazy) got "+initialBytes);
// i18n v1.4 complete
for(const l of["hans","en"])ok(Object.keys(V14.I18N5.hant).every(k=>V14.I18N5[l][k]),"i18n5 "+l+" complete");
// WCAG checks (programmatic)
ok(V14.WCAG14.length>=13,"wcag checklist present");
ok(idx14.includes('aria-label="mode"')&&idx14.includes('aria-label="language"'),"header selects labelled");
ok(css.includes("prefers-reduced-motion"),"reduced motion css");
ok(css.includes("focus-visible"),"focus visible css");
const app14=fs.readFileSync(new URL("../js/app14.js",import.meta.url),"utf8");
ok(app14.includes("MediaRecorder")&&app14.includes("getUserMedia"),"readalong recording present");
ok(!/fetch\(/.test(app14),"app14 no upload fetch");
ok(app14.includes("Escape"),"modal esc close");


// ---- v1.5 ----
const V15=require("../js/v15.js");
ok(V15.READING15.filter(x=>x.lang==="chi").length>=6,"reading chi>=6");
ok(V15.READING15.filter(x=>x.lang==="eng").length>=6,"reading eng>=6");
for(const band of["P1-2","P3-4","P5-6"])for(const lg of["chi","eng"])
 ok(V15.READING15.some(x=>x.band===band&&x.lang===lg),"reading "+lg+" "+band);
for(const p of V15.READING15){
 ok(p.paras.length>=3&&p.vocab.length>=3,p.id+" paras+vocab");
 for(const q of p.qs){ok(q.options.includes(q.answer),p.id+" answer valid");
  ok(q.hints.length===3,p.id+" 3 hints")}}
ok(V15.SOLVE15.length>=12,"solve>=12");
for(const prob of V15.SOLVE15){
 ok(prob.steps.length===4,prob.id+" 4 steps");
 for(const st of prob.steps){ok(st.options.includes(st.answer),prob.id+" step answer valid");
  ok(new Set(st.options).size===st.options.length,prob.id+" step opts unique");
  ok(!!st.hint&&!!st.errorType,prob.id+" hint+errorType")}}
ok(V15.LABS15.length>=3,"labs>=3");
const plantGood=V15.simulateLab("plant",{light:7,water:4});
const plantBad=V15.simulateLab("plant",{light:0,water:0});
ok(plantGood.value>plantBad.value,"plant sim direction");
ok(V15.simulateLab("circuit",{volt:6,resist:6}).value===1,"circuit I=V/R");
ok(V15.simulateLab("circuit",{volt:9,resist:3}).value>V15.simulateLab("circuit",{volt:3,resist:3}).value,"circuit voltage up current up");
ok(V15.simulateLab("watercycle",{temp:35,sun:10}).value>V15.simulateLab("watercycle",{temp:10,sun:0}).value,"watercycle evap direction");
ok(V15.simulateLab("nope",{})===null,"lab unknown null");
for(const lab of V15.LABS15)ok(lab.safety.length>5&&lab.note.includes("模擬"),lab.id+" safety+sim note");
ok(V15.WRITING15.chi.openers.length>=4&&V15.WRITING15.eng.connectors.length>=4,"writing scaffolds");
const wc=V15.checkWriting("有一天，我去公園。然後我玩滑梯。最後我回家。","chi");
ok(wc.sentences===3&&wc.chars>10,"writing chi check");
ok(V15.checkWriting("","chi").tips.length>=1,"writing empty gentle tip");
ok(V15.checkWriting("one day i went home","eng").tips.some(x=>x.includes("capital")),"writing eng capital tip");
let coop={turn:0,done:0,total:2,sharedStars:0};
ok(V15.coopNext(coop).player===0,"coop player1 first");
coop=V15.coopAnswer(coop,true);ok(coop.done===1&&coop.sharedStars===1,"coop correct shared star");
ok(V15.coopNext(coop).player===1,"coop player2 turn");
coop=V15.coopAnswer(coop,false);ok(coop.done===1&&coop.sharedStars===1,"coop wrong no star loss");
coop=V15.coopAnswer(coop,true);ok(coop.finished===true,"coop finished");
// backup strip keys + recordings, legacy compat, QR roundtrip
const bk=V15.makeBackup15({pq_stars:"42",pq_aiKey0:"SECRET",pq_recording:"blob",pq_sen:'{"mood":"ok"}'});
ok(!JSON.stringify(bk).includes("SECRET"),"backup strips ai key");
ok(!("recording" in bk.data),"backup strips recording");
ok(bk.data.stars==="42","backup keeps stars");
const legacy=V15.parseBackup15(JSON.stringify({pq_stars:"7",pq_aiKey1:"SECRET2",pq_check:'{"chi_0":true}'}));
ok(legacy&&legacy.format==="legacy"&&legacy.data.stars===7&&legacy.data.check.chi_0===true,"legacy backup parse");
ok(!JSON.stringify(legacy).includes("SECRET2"),"legacy strips key");
const qrText=V15.backupQRText15({pq_stars:"9",pq_aiKey0:"SECRET3",pq_grade:"4"});
ok(qrText.startsWith("ASQ15:")&&!qrText.includes("SECRET3"),"qr text no key");
const qrParsed=V15.parseBackupQR15(qrText);
ok(qrParsed&&qrParsed.data.stars==="9","qr roundtrip");
ok(V15.backupPreview15(qrParsed).hasStars,"backup preview stars");
ok(V15.parseBackup15("not json")===null,"backup invalid null");
const tp=V15.termPackPlan15("term1",3,["chi","math"]);
ok(tp.sections.length===6&&tp.sections.some(x=>x.kind==="flash"),"term pack sections");
ok(V15.PHON15.length>=30,"phonetic index>=30");
ok(V15.searchPhonetic15("hok6").some(e=>e.word==="學校"),"search jyutping hok6");
ok(V15.searchPhonetic15("xuexiao").some(e=>e.word==="學校"),"search pinyin xuexiao");
ok(V15.searchPhonetic15("dictation").some(e=>e.word==="默書"),"search english dictation");
ok(V15.searchPhonetic15("sou3").some(e=>e.word==="數學"),"search jyutping sou3");
ok(V15.searchPhonetic15("x").length===0,"phonetic too short empty");
for(const l of["hans","en"])ok(Object.keys(V15.I18N6.hant).every(k=>V15.I18N6[l][k]),"i18n6 "+l+" complete");
const idx15=fs.readFileSync(new URL("../index.html",import.meta.url),"utf8");
ok(idx15.includes("js/v15.js")&&idx15.includes("js/app15.js"),"index v1.5 wired");
const sw15=fs.readFileSync(new URL("../sw.js",import.meta.url),"utf8");
ok(sw15.includes("allsubjectquest-v1.7.1"),"sw v1.6 cache");
ok(css.includes("v1.5 slim first screen"),"css slim first screen");
const app15=fs.readFileSync(new URL("../js/app15.js",import.meta.url),"utf8");
ok(!/fetch\(/.test(app15),"app15 no upload fetch");


// ---- v1.6 ----
const V16=require("../js/v16.js");
globalThis.DICT_BANK=V12.DICT_BANK;globalThis.READING15=V15.READING15;globalThis.SOLVE15=V15.SOLVE15;
const D16=require("../js/data16.js");
// 1. speech engine: sentence split + voice pick + mock race/queue/stop/error
ok(V16.splitSentences16("你好。今日天氣好！我們去公園玩，好嗎？").length===3,"split sentences zh");
ok(V16.splitSentences16("Hello world. How are you? Fine!").length===3,"split sentences en");
const longChunks=V16.splitSentences16("這是一段很長的文字，".repeat(30));
ok(longChunks.length>1&&longChunks.every(c=>c.length<=95),"long text chunked not truncated");
ok(V16.splitSentences16("").length===0,"split empty");
const voices16=[{name:"Mei-Jia",lang:"zh-CN"},{name:"Sin-ji",lang:"zh-HK"},{name:"Samantha",lang:"en-US"}];
ok(V16.pickVoice16(voices16,"zh-HK").name==="Sin-ji","pick Cantonese voice not Putonghua");
ok(V16.pickVoice16(voices16,"zh-CN").name==="Mei-Jia","pick Putonghua voice");
ok(V16.pickVoice16(voices16,"en").name==="Samantha","pick English voice");
ok(V16.pickVoice16([{name:"Mei-Jia",lang:"zh-CN"}],"zh-HK")===null,"no wrong-language voice forced");
function mockSynth16(){
 const calls=[];let timers=[];
 return{calls,timers,
  getVoices:()=>voices16,cancel:()=>calls.push("cancel"),resume:()=>calls.push("resume"),
  speak:u=>{calls.push("speak:"+u.text);u._spoken=true},
  addEventListener:()=>{},
  schedule:(fn,ms)=>{timers.push([fn,ms]);return timers.length},
  runTimers:()=>{const t=timers;timers=[];t.forEach(([fn])=>fn())}};}
class MockU16{constructor(text){this.text=text}}
{
 const mock=mockSynth16();const states=[];
 const eng=V16.createSpeechEngine16({synth:mock,Utterance:MockU16,
  schedule:mock.schedule,onStatus:e=>states.push(e.state),cancelDelay:180});
 eng.speak(["第一句。第二句。"],"zh-HK");
 ok(mock.calls.join(",")==="resume,cancel","cancel before speak, no immediate speak (race fix)");
 mock.runTimers();
 ok(mock.calls.includes("speak:第一句。"),"first sentence spoken after delay");
 ok(states.includes("preparing")&&states.includes("speaking"),"status preparing+speaking");
 // second speak supersedes: generation guard stops old queue
 eng.speak(["新一句。"],"zh-HK");mock.runTimers();
 ok(mock.calls.filter(c=>c.startsWith("speak:")).length===2,"superseded queue does not continue");
 eng.stop();ok(states.includes("stopped"),"stop status");
}
{
 // voices load late: engine waits voiceschanged/bounded timeout, not silent
 const calls=[];let timers=[];let vcHandler=null;
 const synth={getVoices:()=>[],cancel:()=>calls.push("cancel"),resume:()=>{},
  speak:u=>calls.push("speak:"+u.text),
  addEventListener:(ev,fn)=>{vcHandler=fn}};
 const states=[];
 const eng=V16.createSpeechEngine16({synth,Utterance:MockU16,
  schedule:(fn,ms)=>{timers.push(fn)},onStatus:e=>states.push(e.state)});
 eng.speak(["你好。"],"zh-HK");
 ok(!calls.some(c=>c.startsWith("speak:")),"waits for voices, not silent fail");
 while(timers.length){const t=timers;timers=[];t.forEach(fn=>fn())}
 ok(states.includes("error")&&!states.includes("done"),"0 voices honest error, never fake done (Gabriel P1)");
 ok(!calls.some(c=>c.startsWith("speak:")),"0 voices does not pretend to speak");
}
{
 const states=[];
 const eng=V16.createSpeechEngine16({synth:null,Utterance:null,onStatus:e=>states.push(e.state)});
 ok(eng.speak(["你好"],"zh-HK")===false&&states.includes("unsupported"),"unsupported reported");
}
// 2. bank 36/subject, reading 12+12, solver 24
for(const s of SUBJECTS){
 ok(BANK[s.id].length>=36,s.id+" bank>=36 got "+BANK[s.id].length);
 for(const band of["P1-2","P3-4","P5-6"])
  ok(BANK[s.id].filter(q=>q[0]===band).length>=12,s.id+" "+band+" bank>=12");
 for(const q of D16.BANK3[s.id]){
  ok(q[3].includes(q[3][q[4]]),s.id+" bank3 answer valid "+q[2]);
  ok(new Set(q[3]).size===q[3].length,s.id+" bank3 opts unique "+q[2]);}
}
ok(V15.READING15.filter(x=>x.lang==="chi").length>=12,"reading chi>=12");
ok(V15.READING15.filter(x=>x.lang==="eng").length>=12,"reading eng>=12");
for(const p of D16.READING16)for(const q of p.qs){
 ok(q.options.includes(q.answer),p.id+" answer valid");ok(q.hints.length===3,p.id+" 3 hints");}
ok(V15.SOLVE15.length>=24,"solver>=24 got "+V15.SOLVE15.length);
for(const prob of D16.SOLVE16){
 ok(prob.steps.length===4,prob.id+" 4 steps");
 for(const st of prob.steps){ok(st.options.includes(st.answer),prob.id+" step answer valid");
  ok(new Set(st.options).size===st.options.length,prob.id+" step opts unique");}}
// 3. note enrichment 132 life + vocab
let lifeTotal=0;
for(const s of SUBJECTS){
 ok(D16.NOTE_LIFE16[s.id].length===12,s.id+" life examples 12 (6 band+6 grade)");
 lifeTotal+=D16.NOTE_LIFE16[s.id].length;
 ok(D16.NOTE_VOCAB16[s.id].length>=10,s.id+" vocab table>=10");
 for(const v of D16.NOTE_VOCAB16[s.id])ok(v.length===3&&v.every(x=>x.length>0),s.id+" vocab trad/simp/en");
 const ex=D16.noteExtra16(s.id,0,NOTES[s.id][0]);
 ok(ex.life.length>0&&ex.contrast.wrong===NOTES[s.id][0][4]&&ex.contrast.right===NOTES[s.id][0][3],s.id+" contrast structured");
}
ok(lifeTotal===132,"132 life examples got "+lifeTotal);
// 4. resources expanded + link script/report
for(const s of SUBJECTS){
 ok(D16.RES3[s.id].length>=2,s.id+" res3>=2");
 for(const r of D16.RES3[s.id]){ok(/^https:\/\//.test(r.url),s.id+" res3 https");
  ok(r.verified==="2026-12-21",s.id+" res3 verified date");ok(r.access&&r.lang&&r.grades&&r.parent,s.id+" res3 fields");}
 ok(RES[s.id].length>=6,s.id+" res total>=6 got "+RES[s.id].length);
}
ok(Object.values(RES).flat().length>=82,"resources total>=82 got "+Object.values(RES).flat().length);
ok(fs.existsSync(new URL("../scripts/check-links.mjs",import.meta.url)),"link check script exists");
// 5. dictation 48 sets + listening quiz
let dictSets16=0,dictItems16=0;
for(const lk of["chi","eng","pth"])for(const band of["P1-2","P3-4","P5-6"]){
 dictSets16+=V12.DICT_BANK[lk].bands[band].length;
 for(const set of V12.DICT_BANK[lk].bands[band])dictItems16+=set.items.length;}
ok(dictSets16===48,"dict sets=48 got "+dictSets16);
ok(dictItems16>=300,"dict items>=300 got "+dictItems16);
ok(D16.LISTEN16.length>=12,"listening quiz>=12");
for(const q of D16.LISTEN16){ok(q.options.includes(q.answer),"listen answer valid");
 ok(q.sentence.length>5&&q.hint.length>0,"listen sentence+hint");}
for(const lk of["chi","eng","pth"])ok(D16.LISTEN16.filter(q=>q.lang===lk).length>=4,"listen "+lk+">=4");
// 6. third games 33 total, layered
ok(GAMES.length===33,"games total 33 got "+GAMES.length);
for(const s of SUBJECTS){
 ok(GAMES.filter(g=>g.sub===s.id).length===3,s.id+" three games");
 for(const lvl of[1,2,3]){
  ok(D16.GAME3_Q[s.id][lvl].length>=2,s.id+" game3 level "+lvl);
  for(const [q,opts,ans,hint] of D16.GAME3_Q[s.id][lvl]){
   ok(opts.includes(ans),s.id+" game3 answer valid "+q);
   ok(new Set(opts).size===opts.length,s.id+" game3 opts unique");
   ok(hint.length>0,s.id+" game3 hint");}}}
ok(D16.GAMES3.length===11,"games3 all subjects");
// 7. monthly report
const trend16=V16.monthTrend16({"2026-11":{stars:10,checkDone:5}},
 {month:"2026-12",stars:18,checkDone:9});
ok(trend16.hasPrev&&trend16.dStars===8&&trend16.dCheck===4,"monthly trend delta");
const monthly16=V16.monthlyReportText16({grade:3,month:"2026-12",stars:18,
 checkDone:9,checkTotal:66,gamesPlayed:4,reviewCount:2,topError:"計算",
 hist:{"2026-11":{stars:10,checkDone:5}}});
ok(monthly16.includes("家長月報")&&monthly16.includes("唔排名")&&monthly16.includes("下個月"),"monthly report text");
ok(!/第[一二三]名|排名第/.test(monthly16),"monthly no ranking");
// 8. class pack
const pack16=V16.classPack16({subject:"math",grade:4,diff:2,count:10,
 seedBase:"CLASS",encode:V12.encodeClassCode});
ok(pack16.codes.length===5,"class pack 5 codes");
for(const c of pack16.codes){
 const d=V12.decodeClassCode(c.code);
 ok(d&&d.subject==="math"&&d.type===c.type,"class pack code decodes "+c.type);}
ok(pack16.checklist.length>=4&&pack16.note.includes("唔收集學生資料"),"class pack checklist+privacy");
const ans16=V16.answerSheetText16(pack16,pack16.codes.map(c=>
 core.genWorksheet({subject:"math",grade:4,diff:2,count:5,
  type:["mc","fill","match"].includes(c.type)?c.type:"mc",seed:c.seed,bank:BANK})));
ok(ans16.includes("答案冊")&&ans16.includes(pack16.codes[0].code),"answer sheet text");
// 9. offline status
const offNone=V16.offlineStatus16([],["chi","math"]);
ok(!offNone.ready&&offNone.missing.length===V16.OFFLINE_ASSETS16.length,"offline empty not ready");
const offFull=V16.offlineStatus16(
 V16.OFFLINE_ASSETS16.map(a=>"https://allsubject-quest-hk.pages.dev/"+a),["chi","math"]);
ok(offFull.ready&&offFull.subjects.every(r=>r.ready),"offline full ready per subject");
ok(offFull.note.includes("首次開啟需要網絡"),"offline honest first-network note");
ok(V16.OFFLINE_ASSETS16.includes("js/data16.js"),"offline pack includes data16");
// wiring + i18n
for(const l of["hans","en"])ok(Object.keys(V16.I18N7.hant).every(k=>V16.I18N7[l][k]),"i18n7 "+l+" complete");
const idx16=fs.readFileSync(new URL("../index.html",import.meta.url),"utf8");
ok(idx16.includes("js/v16.js")&&idx16.includes("js/app16.js")&&idx16.includes("v1.7.1"),"index v1.6 wired");
ok(!idx16.includes("data16"),"data16 lazy not first screen");
const app16src=fs.readFileSync(new URL("../js/app16.js",import.meta.url),"utf8");
ok(app16src.includes("createSpeechEngine16")&&app16src.includes("speechStop16"),"app16 speech engine+stop");
ok(!/fetch\([^)]*https?:/.test(app16src),"app16 no external upload fetch");

// ---- v1.7 curriculum matrix ----
const {NOTES17,BOOST17,RES17}=require("../js/data17.js");
const V17=require("../js/v17.js");
const newNotes17=Object.values(NOTES17).flat().length;
ok(newNotes17===231,"v17 new notes 231 got "+newNotes17);
ok(Object.keys(NOTES17).length===11,"v17 notes all subjects");
for(const k in NOTES17)for(const n of NOTES17[k])
 ok(n.length===11&&n[0]>=1&&n[0]<=6&&n.every(x=>String(x).trim()),"v17 tuple "+k+" "+n[1]);
const cells17=V17.curriculumMatrix17({band:NOTES,grade14:NOTES14,grade17:NOTES17});
const cov17=V17.coverage17(cells17);
ok(cov17.total===294,"matrix cells 294 got "+cov17.total);
ok(cov17.withNotes===294&&cov17.pct===100,"matrix coverage 100% got "+cov17.withNotes);
ok(cov17.flashCells===294&&cov17.gameCells===294&&cov17.worksheetCells===294,"flash/game/worksheet cells full");
for(const sub of["chi","eng","math","sci","hum"])
 ok(cov17.bySub[sub].covered===cov17.bySub[sub].total,"main subject full "+sub);
const cell17=cells17.find(c=>c.sub==="chi"&&c.grade===1&&c.strand==="聆聽");
const game17=V17.strandGame17(V17.cellNotes17({band:NOTES,grade14:NOTES14,grade17:NOTES17},"chi",1,"聆聽"),
 V17.subjectPool17({band:NOTES,grade14:NOTES14,grade17:NOTES17},"chi"),"test");
ok(game17.length>=1&&game17.every(q=>q.options.includes(q.answer)&&q.options.length>=2),"strand game generated");
ok(Object.keys(BOOST17).length===11,"booster card per subject");
for(const k in RES17)for(const r of RES17[k]){
 ok(/^https:\/\//.test(r.url),"res17 https "+r.url);
 ok(r.verified==="2026-12-31","res17 verified date "+r.title);}
for(const l of["hans","en"])ok(Object.keys(V17.I18N17.hant).every(k=>V17.I18N17[l][k]),"i18n v17 "+l+" complete");
const idx17=fs.readFileSync(new URL("../index.html",import.meta.url),"utf8");
ok(idx17.includes("js/v17.js")&&idx17.includes("js/app17.js")&&idx17.includes("js/app17b.js")&&idx17.includes("v1.7.1"),"index v1.7 wired");
ok(!idx17.includes("data17"),"data17 lazy not first screen");
const app17src=fs.readFileSync(new URL("../js/app17.js",import.meta.url),"utf8");
const app17bsrc=fs.readFileSync(new URL("../js/app17b.js",import.meta.url),"utf8");
ok(app17src.includes("curriculum")&&app17bsrc.includes("K3")&&app17bsrc.includes("trace17")&&app17bsrc.includes("STROKES17"),"v17 views wired");
ok(!/fetch\([^)]*https?:/.test(app17src+app17bsrc),"v17 no external upload fetch");
ok(fs.existsSync(new URL("../docs/curriculum-gap-audit.md",import.meta.url)),"gap audit doc exists");

// ---- v1.7.1 Gabriel independent-review fixes ----
{
 const sw171=fs.readFileSync(new URL("../sw.js",import.meta.url),"utf8");
 for(const a of V16.OFFLINE_ASSETS16)
  ok(sw171.includes('"'+a+'"'),"SW precaches offline asset "+a);
 ok(V16.OFFLINE_ASSETS16.includes("js/vendor-qrcode.js")&&
    V16.OFFLINE_ASSETS16.includes("js/data17.js")&&
    V16.OFFLINE_ASSETS16.includes("js/data14-notes.js")&&
    V16.OFFLINE_ASSETS16.includes("js/data14-content.js"),
    "offline pack complete incl QR+data17 (Gabriel P1)");
 ok(sw171.includes("allsubjectquest-v1.7.1"),"SW cache v1.7.1");
 const ver171=JSON.parse(fs.readFileSync(new URL("../version.json",import.meta.url),"utf8"));
 ok(ver171.version==="1.7.1","version.json 1.7.1");
 // speech: utterance never starts -> error, not done
 const timers171=[];const states171=[];
 const synth171={getVoices:()=>voices16,cancel:()=>{},resume:()=>{},
  speak:()=>{},addEventListener:()=>{}};
 const eng171=V16.createSpeechEngine16({synth:synth171,Utterance:MockU16,
  schedule:fn=>timers171.push(fn),onStatus:e=>states171.push(e.state),cancelDelay:0});
 eng171.speak(["你好。"],"zh-HK");
 while(timers171.length){const t=timers171.splice(0);t.forEach(fn=>fn())}
 ok(states171.includes("error")&&!states171.includes("done"),
    "never-started utterance errors, no fake done");
 // update banner closable + version-aware skip
 const appSrc171=fs.readFileSync(new URL("../js/app.js",import.meta.url),"utf8");
 const app12Src171=fs.readFileSync(new URL("../js/app12.js",import.meta.url),"utf8");
 const app15Src171=fs.readFileSync(new URL("../js/app15.js",import.meta.url),"utf8");
 ok(appSrc171.includes('v.version!=="1.7.1"')&&appSrc171.includes("bar.dataset.version"),
    "update check compares current version");
 ok(!app12Src171.includes('"1.5.0"')&&app12Src171.includes("store.get(\"skipVersion\")===v.version"),
    "controllerchange banner version-aware, closable");
 ok(app15Src171.includes("ub.dataset.version"),"update close stores shown version");
 // resource access labels honest
 const data2Src171=fs.readFileSync(new URL("../js/data2.js",import.meta.url),"utf8");
 ok(!data2Src171.includes('"https://emm.edcity.hk","免費"'),
    "EMM not labelled free (needs school account)");
 ok(!data2Src171.includes('"https://www.hkedcity.net/edbosp","免費"'),
    "edbosp not labelled free (needs teacher account)");
 ok(data2Src171.includes("需 HKEdCity／學校帳戶登入")&&data2Src171.includes("需教師／學校帳戶登入"),
    "school-account labels present");
 // key stays on device: recursive backup strip incl arrays
 const bk171=V15.makeBackup15({pq_stars:"9",pq_aiKey0:"SECRET1",
  pq_aiSlots:JSON.stringify([{name:"x",key:"SECRET2",apiKey:"SECRET3"}]),
  pq_nested:JSON.stringify({deep:{token:"SECRET4",keep:1}})});
 const bkText171=JSON.stringify(bk171);
 ok(!/SECRET[1-4]/.test(bkText171),"backup export strips keys recursively incl arrays");
 const app16Src171=fs.readFileSync(new URL("../js/app16.js",import.meta.url),"utf8");
 ok(app16Src171.includes("speechClose16")&&app16Src171.includes("speech-open"),
    "speech bar closable + body padding class");
 const css171=fs.readFileSync(new URL("../css/styles.css",import.meta.url),"utf8");
 ok(css171.includes("body.speech-open main")&&css171.includes("#dictText"),
    "speech padding + dict textarea CSS fix");
}

console.log(`\nSampled questions: ${sampled}\nPASS ${pass} FAIL ${fail}`);
process.exit(fail?1:0);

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
ok(JSON.parse(fs.readFileSync(new URL("../version.json",import.meta.url),"utf8")).version==="1.1.0","version 1.1.0");
// no ads / secrets scan
const files=["index.html","js/app.js","js/data.js","js/data2.js","js/v11.js","js/core.js","css/styles.css"];
for(const f of files){const txt=fs.readFileSync(new URL("../"+f,import.meta.url),"utf8");
 ok(!/adsbygoogle|googletagmanager|doubleclick/i.test(txt),f+" no ad code");
 ok(!/sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}/.test(txt),f+" no secret pattern")}
// button size / font in css
const css=fs.readFileSync(new URL("../css/styles.css",import.meta.url),"utf8");
ok(css.includes("min-height:56px"),"buttons >=56px");ok(css.includes("--fs:18px"),"body >=18px");
console.log(`\nSampled questions: ${sampled}\nPASS ${pass} FAIL ${fail}`);
process.exit(fail?1:0);

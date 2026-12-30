/* Link checker: live-check every RES url, write docs/link-check report.
   Usage: node scripts/check-links.mjs [YYYY-MM-DD]
   Honest statuses: 403/000 may be anti-bot or network, not proof of death;
   review manually before removing a resource. Never guesses URLs. */
import fs from "fs";import vm from "vm";
const ctx={console};ctx.window=ctx;vm.createContext(ctx);
for(const f of["js/data.js","js/data2.js","js/core.js","js/i18n.js","js/v11.js","js/v12.js","js/v13.js","js/v14.js","js/v15.js","js/v16.js","js/data16.js","js/data17.js"])
 vm.runInContext(fs.readFileSync(f,"utf8"),ctx,{filename:f});
const RES=vm.runInContext("RES",ctx);
const date=process.argv[2]||new Date().toISOString().slice(0,10);
const rows=[];
for(const sub in RES)for(const r of RES[sub]){
 let status="000";
 try{
  const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),15000);
  const res=await fetch(r.url,{redirect:"follow",signal:ctl.signal,
   headers:{"user-agent":"Mozilla/5.0 (link check; AllSubject Quest HK)"}});
  clearTimeout(to);status=String(res.status);
 }catch(e){status="000 ("+(e.cause&&e.cause.code||e.name)+")"}
 rows.push({sub,title:r.title,url:r.url,status});
 console.log(status,sub,r.url);
}
const ok=rows.filter(r=>r.status.startsWith("2")||r.status.startsWith("3")).length;
const md=["# 資源連結檢查報告 "+date,"",
 "共 "+rows.length+" 項，HTTP 2xx/3xx："+ok+" 項。",
 "403/000 可能係網站防機械人或網絡問題，唔等於連結失效；移除資源前要人手覆核。唔估 URL。","",
 "| 科目 | 資源 | 狀態 | URL |","|---|---|---|---|",
 ...rows.map(r=>"| "+r.sub+" | "+r.title+" | "+r.status+" | "+r.url+" |"),""].join("\n");
fs.writeFileSync("docs/link-check-"+date+".md",md);
console.log("\nWrote docs/link-check-"+date+".md",ok+"/"+rows.length,"ok");

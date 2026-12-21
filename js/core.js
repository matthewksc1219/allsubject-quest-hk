// Pure logic (Node-testable)
function hashSeed(s){let h=2166136261;for(const c of String(s)){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let a=hashSeed(seed);return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuffle(arr,r){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function bandOf(grade){return grade<=2?"P1-2":grade<=4?"P3-4":"P5-6"}
function mathQ(grade,diff,r){
 const max=[20,100,500,1000,10000,100000][grade-1]*(diff===3?2:1);
 const ops=grade<=2?["+","−"]:grade<=4?["+","−","×","÷"]:["+","−","×","÷","%","frac"];
 const op=ops[Math.floor(r()*ops.length)];let a,b,ans,q;
 if(op==="+"){a=1+Math.floor(r()*max);b=1+Math.floor(r()*max);ans=a+b;q=`${a} + ${b} = ?`}
 else if(op==="−"){a=1+Math.floor(r()*max);b=1+Math.floor(r()*a);ans=a-b;q=`${a} − ${b} = ?`}
 else if(op==="×"){a=2+Math.floor(r()*(grade<=3?9:grade<=4?49:99));b=2+Math.floor(r()*9);ans=a*b;q=`${a} × ${b} = ?`}
 else if(op==="÷"){b=2+Math.floor(r()*9);ans=2+Math.floor(r()*49);a=b*ans;q=`${a} ÷ ${b} = ?`}
 else if(op==="%"){const p=[10,20,25,50,75][Math.floor(r()*5)];a=[40,80,100,200,400][Math.floor(r()*5)];ans=a*p/100;q=`${a} 的 ${p}% 是多少？`}
 else{const d=2+Math.floor(r()*8);const n=1+Math.floor(r()*(d-1));const k=2+Math.floor(r()*5);ans=`${n*k}/${d*k}`;q=`${n}/${d} = ?/${d*k}（填分子）`;ans=String(n*k)}
 const num=Number(ans);const opts=new Set([String(ans)]);
 while(opts.size<4){const d=Math.max(1,Math.round(Math.abs(num)*(0.1+r()*0.4))||1);opts.add(String(num+(r()<0.5?-d:d)+ (opts.size)))}
 return{q,options:shuffle([...opts],r),answer:String(ans),explain:"逐位計算，算完用逆運算或估算驗證。"};
}
function genWorksheet({subject,grade=3,diff=1,count=10,type="mc",seed="PQ",bank}){
 const r=rng(seed+subject+grade+diff+type);const band=bandOf(grade);const out=[];
 if(subject==="math"){for(let i=0;i<count;i++){const m=mathQ(grade,diff,r);out.push(type==="fill"?{q:m.q,options:null,answer:m.answer,explain:m.explain}:{...m})}return out}
 const pool=(bank[subject]||[]).filter(x=>x[0]===band);
 const src=pool.length>=4?pool:(bank[subject]||[]);
 if(!src.length)return out;
 let items=shuffle(src,r);
 for(let i=0;i<count;i++){const it=items[i%items.length];if(i>0&&i%items.length===0)items=shuffle(src,r);
  const[qBand,q,opts,ai,ex]=it;const ans=opts[ai];
  if(type==="fill")out.push({q:q+"（填答案）",options:null,answer:ans,explain:ex});
  else if(type==="match")out.push({q:"配對："+q,options:shuffle(opts,r),answer:ans,explain:ex});
  else out.push({q,options:shuffle(opts,r),answer:ans,explain:ex});}
 return out;
}
function splitDictation(text){return String(text||"").split(/[\n,，、;；\/|]+/).map(s=>s.trim()).filter(Boolean)}
function compareDictation(target,input){
 const t=[...String(target)],i=[...String(input)];const cells=t.map((ch,idx)=>({ch,got:i[idx]||"",ok:i[idx]===ch}));
 return{cells,correct:cells.filter(c=>c.ok).length,total:t.length,extra:i.slice(t.length).join("")};
}
function nextReviewDates(from=new Date()){return[1,3,7].map(d=>{const x=new Date(from);x.setDate(x.getDate()+d);return x.toISOString().slice(0,10)})}
function mixColor(a,b){const table={"紅+黃":"橙","黃+紅":"橙","黃+藍":"綠","藍+黃":"綠","紅+藍":"紫","藍+紅":"紫","紅+白":"粉紅","白+紅":"粉紅","藍+白":"粉藍","白+藍":"粉藍","黑+白":"灰","白+黑":"灰"};return table[a+"+"+b]||(a===b?a:"混合色（試下其他配搭）")}
function mazeStep(pos,dir,walls,w=5,h=5){const d={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[dir];if(!d)return pos;const nx=pos.x+d[0],ny=pos.y+d[1];if(nx<0||ny<0||nx>=w||ny>=h||walls.some(p=>p.x===nx&&p.y===ny))return pos;return{x:nx,y:ny}}
if(typeof module!=="undefined")module.exports={hashSeed,rng,shuffle,bandOf,mathQ,genWorksheet,splitDictation,compareDictation,nextReviewDates,mixColor,mazeStep};

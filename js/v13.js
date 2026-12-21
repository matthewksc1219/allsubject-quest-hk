/* v1.3.0 layout design batch: pure logic (Node-testable) + i18n.
   Original SVG/CSS only, no external images/fonts. Device-only settings. */
const UI13_DEFAULTS={layout:"map",theme:"light",mascot:true,season:true,role:"child",fxSound:true};
const LAYOUTS13=["map","list","big"],THEMES13=["light","dark","eye","contrast"],ROLES13=["child","parent","teacher"];
function normalizeUI13(raw){
 const u={...UI13_DEFAULTS,...(raw&&typeof raw==="object"?raw:{})};
 if(!LAYOUTS13.includes(u.layout))u.layout="map";
 if(!THEMES13.includes(u.theme))u.theme="light";
 if(!ROLES13.includes(u.role))u.role="child";
 u.mascot=u.mascot!==false;u.season=u.season!==false;u.fxSound=u.fxSound!==false;
 return u;
}
/* mascot visible only when enabled and not low-stimulation/quiet */
function mascotVisible(ui,sen){
 const u=normalizeUI13(ui);const s=sen||{};
 if(!u.mascot)return false;
 if(s.lowStim)return false;
 if(Array.isArray(s.profiles)&&(s.profiles.includes("quiet")||s.profiles.includes("cards")))return false;
 return true;
}
/* season decoration by month: gentle, no countdown pressure */
function seasonOf(date){
 const m=(date instanceof Date?date:new Date(date||Date.now())).getMonth()+1;
 if(m===1||m===2)return{id:"newyear",icon:"🧧",key:"seasonNewYear"};
 if(m===3||m===4)return{id:"easter",icon:"🐣",key:"seasonEaster"};
 if(m===7||m===8)return{id:"summer",icon:"🌻",key:"seasonSummer"};
 if(m===12)return{id:"winter",icon:"❄️",key:"seasonWinter"};
 return{id:"spring",icon:"🌱",key:"seasonSpring"};
}
/* WCAG contrast */
function relLum(hex){
 const c=String(hex).replace("#","").match(/../g).map(x=>parseInt(x,16)/255)
  .map(v=>v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4));
 return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2];
}
function contrastRatio(a,b){
 const x=relLum(a),y=relLum(b);
 return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);
}
const THEME13_COLORS={
 light:{bg:"#fffaf0",card:"#ffffff",ink:"#1e293b",muted:"#475569"},
 dark:{bg:"#0f172a",card:"#1e293b",ink:"#f8fafc",muted:"#cbd5e1"},
 eye:{bg:"#f7f0dc",card:"#fffdf4",ink:"#3f3428",muted:"#6b5d4f"},
 contrast:{bg:"#ffffff",card:"#ffffff",ink:"#000000",muted:"#111111"}};
/* subject dashboard summary (pure) */
function subjectDash({checked=0,total=0,attempts=0,correct=0,games=0}={}){
 const pct=total?Math.round(checked/total*100):0;
 const level=checked===0&&attempts===0&&games===0?"notStarted"
  :(pct>=60||(attempts>=10&&correct/attempts>=0.8))?"steady":"practising";
 return{pct,level,checked,total};
}
/* i18n v1.3 */
const I18N4={
 hant:{layoutTitle:"版面設計",layoutMap:"🗺️ 探險地圖版",layoutList:"📋 大卡清單版",layoutBig:"🔠 大字版",
  themeTitle:"主題",themeLight:"☀️ 明亮",themeDark:"🌙 深色",themeEye:"👀 護眼",themeContrast:"⬛ 高對比",
  mascotTitle:"吉祥物小探險家",mascotOn:"顯示小探險家（低刺激模式自動收起）",
  seasonTitle:"季節小裝飾",seasonOn:"顯示季節裝飾（可關閉）",
  roleTitle:"版面分流",roleChild:"🧒 小朋友版",roleParent:"👨‍👩‍👧 家長版",roleTeacher:"🧑‍🏫 教師版",
  fxSoundTitle:"音效",fxSoundOn:"輕音效（預設細聲，可關閉）",
  todaySteps:"今日三小步",continueLast:"繼續上次",islandMap:"探險島地圖",tapIsland:"撳一個島入科目",
  mascotHello:"你好！我係小探險家，今日慢慢嚟，一小步都係進步。",mascotRest:"休息下啦，飲啖水，望下遠處 🌿",
  mascotWin:"做得好！⭐ 星星只升不跌。",mascotName:"小探險家",
  seasonNewYear:"新年快樂，慢慢進步就好 🧧",seasonEaster:"復活節快樂，新開始慢慢嚟 🐣",
  seasonSummer:"暑假慢慢玩、慢慢學 🌻",seasonWinter:"冬天記得保暖，溫習一小段就好 ❄️",
  seasonSpring:"新一季，今日一小步 🌱",
  parentHome:"家長版：週報同溫習計劃喺度",teacherHome:"教師版：派卷碼同資源喺度",
  goWeekly:"睇家長週報",goPlan:"溫習計劃",goClassCode:"教師派卷碼",goResources:"核實資源"},
 hans:{layoutTitle:"版面设计",layoutMap:"🗺️ 探险地图版",layoutList:"📋 大卡清单版",layoutBig:"🔠 大字版",
  themeTitle:"主题",themeLight:"☀️ 明亮",themeDark:"🌙 深色",themeEye:"👀 护眼",themeContrast:"⬛ 高对比",
  mascotTitle:"吉祥物小探险家",mascotOn:"显示小探险家（低刺激模式自动收起）",
  seasonTitle:"季节小装饰",seasonOn:"显示季节装饰（可关闭）",
  roleTitle:"版面分流",roleChild:"🧒 小朋友版",roleParent:"👨‍👩‍👧 家长版",roleTeacher:"🧑‍🏫 教师版",
  fxSoundTitle:"音效",fxSoundOn:"轻音效（默认小声，可关闭）",
  todaySteps:"今日三小步",continueLast:"继续上次",islandMap:"探险岛地图",tapIsland:"按一个岛进科目",
  mascotHello:"你好！我是小探险家，今天慢慢来，一小步也是进步。",mascotRest:"休息一下，喝口水，看看远处 🌿",
  mascotWin:"做得好！⭐ 星星只升不跌。",mascotName:"小探险家",
  seasonNewYear:"新年快乐，慢慢进步就好 🧧",seasonEaster:"复活节快乐，新开始慢慢来 🐣",
  seasonSummer:"暑假慢慢玩、慢慢学 🌻",seasonWinter:"冬天记得保暖，温习一小段就好 ❄️",
  seasonSpring:"新一季，今天一小步 🌱",
  parentHome:"家长版：周报和温习计划在这里",teacherHome:"教师版：派卷码和资源在这里",
  goWeekly:"看家长周报",goPlan:"温习计划",goClassCode:"教师派卷码",goResources:"核实资源"},
 en:{layoutTitle:"Layout design",layoutMap:"🗺️ Adventure map",layoutList:"📋 Big-card list",layoutBig:"🔠 Large text",
  themeTitle:"Theme",themeLight:"☀️ Light",themeDark:"🌙 Dark",themeEye:"👀 Eye-care",themeContrast:"⬛ High contrast",
  mascotTitle:"Mascot explorer",mascotOn:"Show the little explorer (auto-hidden in low-stimulation mode)",
  seasonTitle:"Seasonal decoration",seasonOn:"Show seasonal decoration (can turn off)",
  roleTitle:"Audience layout",roleChild:"🧒 Child",roleParent:"👨‍👩‍👧 Parent",roleTeacher:"🧑‍🏫 Teacher",
  fxSoundTitle:"Sound effects",fxSoundOn:"Gentle sound effects (quiet by default, can turn off)",
  todaySteps:"Today's 3 small steps",continueLast:"Continue where you left off",islandMap:"Adventure island map",tapIsland:"Tap an island to open a subject",
  mascotHello:"Hi! I'm the little explorer. Take it slowly today — one small step counts.",mascotRest:"Take a rest, drink some water, look far away 🌿",
  mascotWin:"Well done! ⭐ Stars only go up.",mascotName:"Little explorer",
  seasonNewYear:"Happy New Year — slow progress is fine 🧧",seasonEaster:"Happy Easter — a fresh start, take it slowly 🐣",
  seasonSummer:"Summer: play slowly, learn slowly 🌻",seasonWinter:"Keep warm in winter; a short review is enough ❄️",
  seasonSpring:"A new season, one small step today 🌱",
  parentHome:"Parent layout: weekly report and study plan here",teacherHome:"Teacher layout: class codes and resources here",
  goWeekly:"Parent weekly report",goPlan:"Study plan",goClassCode:"Teacher class code",goResources:"Verified resources"}};
if(typeof I18N!=="undefined")for(const l in I18N4)Object.assign(I18N[l],I18N4[l]);
if(typeof module!=="undefined")module.exports={UI13_DEFAULTS,LAYOUTS13,THEMES13,ROLES13,normalizeUI13,mascotVisible,seasonOf,relLum,contrastRatio,THEME13_COLORS,subjectDash,I18N4};

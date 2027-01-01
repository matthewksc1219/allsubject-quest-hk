const CACHE="allsubjectquest-v1.7.1";
const ASSETS=["./", "index.html", "css/styles.css", "js/data.js", "js/data2.js", "js/core.js", "js/i18n.js", "js/v11.js", "js/app.js", "js/sen.js", "js/v12.js", "js/app12.js", "js/v13.js", "js/app13.js", "js/v14.js", "js/app14.js", "js/data14-notes.js", "js/data14-content.js", "js/v15.js", "js/app15.js", "js/v16.js", "js/app16.js", "js/data16.js", "js/v17.js", "js/app17.js", "js/app17b.js", "js/data17.js", "js/vendor-qrcode.js", "manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png", "version.json"];
/* v1.7.1 (Gabriel P1 fix): precache list now includes every runtime JS
   (data14 notes/content, data16, data17, vendor-qrcode) so the offline
   claim matches reality: after first load + SW install, all subjects'
   notes/worksheets/games/dictation/QR work offline. External resource
   links still need network (labelled in UI). */
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 e.respondWith(caches.match(e.request,{ignoreSearch:e.request.mode==="navigate"}).then(hit=>{
  if(hit)return hit;
  return fetch(e.request).then(res=>{
   if(res.ok&&new URL(e.request.url).origin===location.origin){
    const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
   return res;
  }).catch(err=>{
   if(e.request.mode==="navigate")
    return caches.match("index.html").then(r=>r||caches.match("./"));
   throw err;
  });
 }))});

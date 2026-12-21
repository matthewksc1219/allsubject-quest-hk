const CACHE="allsubjectquest-v1.3.0";
const ASSETS=["./","index.html","css/styles.css","js/data.js","js/data2.js","js/core.js","js/i18n.js","js/v11.js","js/app.js","js/sen.js","js/vendor-qrcode.js","js/v12.js","js/app12.js","js/v13.js","js/app13.js","manifest.webmanifest","icons/icon.svg","icons/icon-192.png","icons/icon-512.png","version.json"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request)))});

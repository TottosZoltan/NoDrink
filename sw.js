const VER="1.3.0",CACHE="nodrink-"+VER;
const FILES=["./","index.html","style.css","app.js","data.js","cloud.js","firebase-config.js","manifest.json","logo.svg","favicon-32.png","apple-touch-icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{}))))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("message",e=>{if(e.data&&e.data.type==="SKIP_WAITING")self.skipWaiting()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{const cp=n.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return n}).catch(()=>caches.match("index.html"))))});
self.addEventListener("push",e=>{let p={};try{p=e.data.json()}catch(x){}const d=p.data||p.notification||{};e.waitUntil(self.registration.showNotification(d.title||"NoDrink",{body:d.body||"Itt vagy még?",icon:"icon-192.png",badge:"favicon-32.png"}))});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window"}).then(l=>l.length?l[0].focus():clients.openWindow("./index.html")))});

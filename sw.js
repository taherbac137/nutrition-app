const PREFIX = "nutrition-pwa-"+encodeURIComponent(self.registration.scope)+"-";
const CACHE = PREFIX+"v3";
const FILES = ["./","./index.html","./style.css","./core.js","./foods.js","./art.js","./app.js","./manifest.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png"];
self.addEventListener("install",event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
  const req=event.request;
  if(req.method!=="GET"||!req.url.startsWith(self.registration.scope))return;
  event.respondWith(caches.open(CACHE).then(async cache=>{
    const hit=await cache.match(req);
    if(hit)return hit;
    if(req.mode==="navigate")return (await cache.match("./index.html"))||fetch(req);
    return fetch(req);
  }));
});

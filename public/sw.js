const NAME="luma-public-98167f0db20b35b8", FILES=["/static/app.css", "/static/public.css", "/static/extras.css", "/static/offline.html", "/static/install.js", "/static/trial.css", "/static/assets/luma.svg", "/static/assets/icons.svg", "/static/assets/inter.woff2", "/static/icons/luma-180.png", "/static/icons/luma-192.png", "/static/icons/luma-512.png"];
// NAME e FILES são gerados pelo servidor a partir dos arquivos públicos.
self.addEventListener("install",event=>{
 event.waitUntil((async()=>{
   const cache=await caches.open(NAME);
   await cache.addAll(FILES.map(file=>new Request(file,{credentials:"omit",cache:"reload",redirect:"error"})));
   await self.skipWaiting();
 })());
});
self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{
   for (const key of await caches.keys()) if(key.startsWith("luma-public-")&&key!==NAME) await caches.delete(key);
   await self.clients.claim();
 })());
});
self.addEventListener("fetch",event=>{
 const req=event.request, url=new URL(req.url);
 if(req.method!=="GET"||url.origin!==self.location.origin)return;
 if(!url.search && FILES.includes(url.pathname)) {
   event.respondWith(caches.open(NAME).then(c=>c.match(url.pathname)).then(cached=>cached||fetch(req)));
 }else if(req.mode==="navigate"){
   event.respondWith(fetch(req,{cache:"no-store"}).catch(async()=> (await caches.open(NAME)).match("/static/offline.html")));
 }
});

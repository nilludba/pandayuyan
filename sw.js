// ?l= and ?les= only tell the page which lesson it is in, so the address without them is fetched and one copy serves every lesson.
// packs (?v=...) never change under one address: phone first. Everything else: network first, saved copy without internet.
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open("site").then(c=>c.addAll(["doroga.html","p/cat.json","p/keys.json","p/silence.mp3"])))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!="GET"||u.origin!=location.origin||e.request.headers.has("range"))return;
 if(u.searchParams.has("v"))return e.respondWith(caches.open("packs1").then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok)c.put(e.request,n.clone()).catch(()=>{});return n}))));
 e.respondWith(fetch(u.pathname,{cache:"no-cache"}).then(n=>{if(n.status==200&&!u.pathname.includes("/a/")){const k=n.clone();caches.open("site").then(c=>c.put(u.pathname,k)).catch(()=>{})}return n}).catch(()=>caches.match(u.pathname).then(r=>r||Response.error())))});

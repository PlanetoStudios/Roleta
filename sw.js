const V='roleta-personagens-60df4f01',A=["./", "apple-touch-icon.png", "bungee-latin-400-normal.woff2", "bungee-latin-ext-400-normal.woff2", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "index.html", "manifest.json", "rubik-latin-ext-wght-normal.woff2", "rubik-latin-wght-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
// apaga só os caches antigos deste jogo, sem mexer nos outros jogos do mesmo site
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('roleta-personagens-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 e.respondWith(r.mode=='navigate'?fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put('./',y))}return x}).catch(()=>caches.open(V).then(c=>c.match('./'))):caches.open(V).then(c=>c.match(r)).then(m=>m||fetch(r)))});

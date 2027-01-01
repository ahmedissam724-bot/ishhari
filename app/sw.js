// يعمل بلا إنترنت بعد أول فتح. غيّر الرقم مع كل إصدار.
const C='ishhari-5',S=['./','index.html','shakl.css','app.js','qalib.js','rasm.js','sawt.js','tasdir.js','mahfuz.js','tafiil.js','kharij.js','icon.svg','lib/mediabunny.min.mjs'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(S)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ishhari-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;const big=/\.(bin|wasm|woff2|mjs|mp3|jpg)$/.test(u.pathname),net=()=>fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r});e.respondWith(big?caches.match(e.request).then(r=>r||net()):net().catch(()=>caches.match(e.request)))});

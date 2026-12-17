const CACHE='ui-demo-v3.0';
const ASSETS=['./','./index.html','./style.css?v=3.0','./script.js?v=3.0','./custom.js?v=3.0','./manage.js?v=3.0','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>/^ui-demo-v\d/.test(k)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(async()=>{const c=await caches.open(CACHE);return await c.match('./index.html')||Response.error()}));return;}e.respondWith(caches.open(CACHE).then(async c=>await c.match(e.request)||fetch(e.request)));});

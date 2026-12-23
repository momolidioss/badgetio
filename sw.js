// Opens from the copy saved on the phone, so no connection is needed.
// When online it fetches the newest files for the next time the app is opened.
const C='budget-app',F=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "commissioner-greek-400.woff2", "commissioner-latin-400.woff2", "commissioner-greek-600.woff2", "commissioner-latin-600.woff2", "commissioner-greek-800.woff2", "commissioner-latin-800.woff2"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
  const key=r.mode==='navigate'?new URL('./',self.registration.scope).href:r.url;
  const fresh=fetch(key,{cache:'no-cache'}).then(async x=>{if(x.ok&&!x.redirected)await(await caches.open(C)).put(key,x.clone());return x});
  e.waitUntil(fresh.catch(()=>{}));e.respondWith(caches.match(key).then(x=>x||fresh))});

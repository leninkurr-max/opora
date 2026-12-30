const assets=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./sdk.js'];
const prefix='opora4:'+encodeURIComponent(self.registration.scope)+':',version=prefix+'ead7bf2c4e77';
const allow=new Set(assets.map(url=>new URL(url,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll([...allow].map(url=>new Request(url,{cache:'reload',credentials:'omit',redirect:'error'}))))));
self.addEventListener('message',e=>{if(e.data==='apply-update')e.waitUntil(self.skipWaiting())});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 let r=e.request;
 if(r.method!=='GET'||!allow.has(r.url)||r.headers.has('authorization'))return;
 e.respondWith(caches.open(version).then(async c=>await c.match(r)||fetch(r)))
})

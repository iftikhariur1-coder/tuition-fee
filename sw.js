const C='mk-v4',F=['./','./manifest.json','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
const clean=async r=>{if(!r||!r.redirected)return r;const b=await r.blob();return new Response(b,{status:200,statusText:'OK',headers:r.headers})};
const put=(u,res)=>{if(res&&res.ok)caches.open(C).then(c=>c.put(u,res.clone()))};
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(u,{cache:'reload'}).then(clean).then(r=>{if(r&&r.ok)return c.put(u,r)}))))) ;self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 if(q.mode==='navigate'){e.respondWith(caches.match('./').then(r=>{const n=fetch('./',{cache:'reload'}).then(clean).then(res=>{put('./',res);return res}).catch(()=>r);return r||n}));return}
 e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>{const n=fetch(q).then(clean).then(res=>{put(q,res);return res}).catch(()=>r);return r||n}))});

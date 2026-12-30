const C='orlando-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add('./')))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Internet primeiro; sem sinal, usa a última cópia salva.
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||!(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  const chave=r.mode==='navigate'?'./':r;
  e.respondWith(fetch(r,u.origin===location.origin?{cache:'no-cache'}:{}).then(res=>{
    if(res.ok||res.type==='opaque'){const copia=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(chave,copia)))}
    return res;
  }).catch(()=>caches.match(chave)));
});

// TaxAdvice - Inclusao IBS CBS IS: permite instalar como programa e abrir mesmo com internet instavel.
const CACHE='taxadvice-inclusao-20261215-862723';
const BASICOS=['./','manifest.webmanifest','icone-192.png','icone-512.png','favicon.ico'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASICOS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return; // login, Supabase e BrasilAPI sempre direto na internet
  e.respondWith(fetch(r).then(resp=>{if(resp.ok){const cp=resp.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return resp})
    .catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('./'):Response.error()))));
});

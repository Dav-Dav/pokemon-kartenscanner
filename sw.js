const V='kartenscanner-v14';
const SHELL=['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='kartenscanner-data').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(u.origin===location.origin){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));return}
  /* Kartendaten, Bilder, OCR-Dateien: Netz zuerst, sonst Cache */
  if(/tcgdex\.net|jsdelivr\.net|tessdata|fonts\.(googleapis|gstatic)\.com/.test(u.host+u.pathname)){e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open('kartenscanner-data').then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))}
});

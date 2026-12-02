const CACHE='yisus-music-v1';
const CORE=['./','./yisus-music-movil-sin-youtube-automatico.html','./YISUS-MUSIC-GAMING.html','./manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.filter(Boolean))).catch(()=>{})); self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))); self.clients.claim();});
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  const url=new URL(req.url);
  if(url.origin!==location.origin){ return; }
  e.respondWith(caches.match(req).then(cached=>{
    const fetchP=fetch(req).then(res=>{ const copy=res.clone(); caches.open(CACHE).then(c=>c.put(req,copy)).catch(()=>{}); return res; }).catch(()=>cached);
    return cached || fetchP;
  }));
});

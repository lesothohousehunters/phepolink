// Works offline: serves the saved copy at once and refreshes it in the background.
const CACHE='phepolink-v4';
const FILES=['./', 'index.html', 'app.js', 'data.js', 'manifest.webmanifest', 'bed-s.webp', 'bed.webp', 'carrots-s.webp', 'carrots.webp', 'chard-s.webp', 'chard.webp', 'farmer-s.webp', 'farmer.webp', 'garden-s.webp', 'garden-w.webp', 'garden.webp', 'jars-s.webp', 'logo.webp', 'process-s.webp', 'process-w.webp', 'process.webp', 'sack-s.webp', 'sack.webp', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('phepolink-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||!(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(e.request,{ignoreSearch:u.origin===location.origin});
    const net=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}
    return net;
  }));
});

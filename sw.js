// Hace que la app abra sin conexión. Con conexión, siempre busca la última versión
const V='pachanga-64dafb15',F=["./", "manifest.webmanifest", "icono-192.png", "fuentes/barlow-condensed-latin-600-normal.woff2", "fuentes/barlow-condensed-latin-700-normal.woff2", "fuentes/barlow-condensed-latin-800-italic.woff2", "fuentes/barlow-latin-400-normal.woff2", "fuentes/barlow-latin-500-normal.woff2", "fuentes/barlow-latin-600-normal.woff2", "fuentes/barlow-latin-700-normal.woff2"]
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>skipWaiting())))
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pachanga-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())))
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return
  if(e.request.mode==='navigate')e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(V).then(c=>c.put('./',k)))}return r}).catch(()=>caches.match('./')))
  else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))})

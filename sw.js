const V = 'atlas-1797268410';
const BASE = ['./', 'index.html', 'petrografia.html', 'petro.css', 'manifest.webmanifest', 'icono-192.png', 'data/indice.json',
  'vendor/three/three.module.js', 'vendor/three/addons/controls/OrbitControls.js', 'vendor/three/addons/geometries/ConvexGeometry.js',
  'vendor/three/addons/math/ConvexHull.js', 'vendor/three/addons/renderers/CSS2DRenderer.js',
  'js/a.js', 'js/p.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // red primero (siempre la versión más nueva); si no hay internet, lo guardado
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});

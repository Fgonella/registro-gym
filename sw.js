// Funciona sin cobertura: responde desde la copia local y la actualiza en segundo plano.
const CACHE = 'registro-gym-v7';
const FILES = ['./', 'index.html', 'app.css', 'app.js', 'nutrition.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('registro-gym-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const fresh = fetch(e.request, { cache: 'no-cache' }).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(e.request, res.clone());
    return res;
  });
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fresh));
  e.waitUntil(fresh.catch(() => {}));
});

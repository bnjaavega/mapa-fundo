const CACHE = 'mapa-fundo-62916c5ce1';
const ASSETS = ["./","./assets/index-COrOuzxM.css","./assets/index-otq5oI8e.js","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable.png","./index.html","./manifest.webmanifest","./maps/ilustrado.webp","./maps/satelite-caminos.webp","./maps/satelite.webp"];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('mapa-fundo-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(CACHE).then(async (c) => {
      const hit = await c.match(req, { ignoreSearch: true, ignoreVary: true });
      if (hit) return hit;
      try {
        return await fetch(req);
      } catch (err) {
        if (req.mode === 'navigate') return c.match('./index.html');
        throw err;
      }
    }),
  );
});

// Service Worker: speichert die App für die Offline-Nutzung.
// Bei jeder Änderung an der App die Versionsnummer erhöhen, damit das Update ankommt.
const VERSION = 'atatuerk-v8';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './foods.json',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    // cache: 'reload' umgeht den HTTP-Cache, damit wirklich die neue Version geladen wird
    await Promise.all(FILES.map(async url => {
      const res = await fetch(new Request(url, { cache: 'reload' }));
      if (!res.ok) throw new Error(url + ' ' + res.status);
      await cache.put(url, res);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key !== VERSION) await caches.delete(key);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // fremde Adressen: direkt ins Netz
  // Nur die App selbst (Startadresse bzw. index.html) kommt beim Öffnen aus dem Speicher – andere Seiten ganz normal
  const scope = new URL(self.registration.scope).pathname;
  const isApp = url.pathname === scope || url.pathname === scope + 'index.html';
  if (req.mode === 'navigate' && !isApp) return;
  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    // Ausdrücklich „frisch“ angefragt (z. B. von der Test-Seite): zuerst aus dem Netz, nur offline aus dem Speicher
    if (req.cache === 'no-store' || req.cache === 'reload') {
      try { return await fetch(req); } catch (e) { const hit = await cache.match(req, { ignoreSearch: true }); if (hit) return hit; throw e; }
    }
    if (req.mode === 'navigate') {
      const hit = await cache.match('./index.html');
      if (hit) return hit;
    }
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      return await fetch(req);
    } catch (e) {
      return new Response('Offline', { status: 503, statusText: 'Offline' });
    }
  })());
});

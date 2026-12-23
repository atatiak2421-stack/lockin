// Service Worker: speichert die App für die Offline-Nutzung.
// Bei jeder Änderung: dieselbe Nummer hier und bei APP_VERSION in index.html, dann beide Dateien gemeinsam hochladen.
// Passen die beiden nicht zusammen (Upload halb fertig), wird das Update verworfen und später neu versucht – die alte Version läuft weiter.
const APP_VERSION = '2.6.3';
const FOODS = '2.6.3'; // Stand von foods.json (steht dort als "version"), nur ändern, wenn sich die Liste ändert
const VERSION = 'atatuerk-' + APP_VERSION;
const OURS = key => /^(atatuerk|logbuch|lockin)-/.test(key); // andere Seiten auf derselben Adresse nicht anfassen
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
  let fresh = true;
  event.waitUntil((async () => {
    fresh = !(await caches.has(VERSION));
    const cache = await caches.open(VERSION);
    // cache: 'reload' umgeht den HTTP-Cache, damit wirklich die neue Version geladen wird
    await Promise.all(FILES.map(async url => {
      const res = await fetch(new Request(url, { cache: 'reload' }));
      if (!res.ok) throw new Error(url + ' ' + res.status);
      if (/^\.\/(index\.html)?$/.test(url) && !(await res.clone().text()).includes(`APP_VERSION = '${APP_VERSION}'`)) throw new Error('index.html passt nicht zu ' + VERSION);
      if (url === './foods.json' && !(await res.clone().text()).includes(`"version":"${FOODS}"`)) throw new Error('foods.json ist noch die alte');
      await cache.put(url, res);
    }));
    // Ab 2.2.0 wartet das Update, bis man in der App „Neu laden“ tippt.
    // Nur der Umstieg von der alten Zählung (…-v8) läuft noch wie früher, weil die alte App das Warten nicht kennt.
    if ((await caches.keys()).some(k => OURS(k) && /-v\d+$/.test(k))) await self.skipWaiting();
  })().catch(async e => { if (fresh) await caches.delete(VERSION); throw e; }));
});
self.addEventListener('message', event => { if (event.data === 'SKIP_WAITING') self.skipWaiting(); });

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key !== VERSION && OURS(key)) await caches.delete(key);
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

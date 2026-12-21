// Card charges app: keeps the app screens on the phone so it opens fast. Data always comes live from the server.
const V = 'cc-5c2412c6', SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // server calls go straight to Google
  // always try the newest version first; use the saved copy only when offline
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => { if (r.ok) { const copy = r.clone(); caches.open(V).then(c => c.put(e.request, copy)); } return r; })
    .catch(() => caches.open(V).then(c => c.match(e.request, {ignoreSearch: true}))));
});

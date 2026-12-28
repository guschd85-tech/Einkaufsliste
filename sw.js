// Netz zuerst, sonst Kopie: App startet so auch ohne Empfang. Firebase wird nie zwischengespeichert.
self.addEventListener('install', e => e.waitUntil(caches.open('ek').then(c => c.addAll(['./', 'angebote.json', 'icon.png'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !(u.origin === location.origin || /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))) return;
  e.respondWith((async () => {
    const c = await caches.open('ek');
    const net = fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; });
    const slow = new Promise(ok => setTimeout(ok, 3000));   // schwacher Empfang im Laden: nach 3 s Kopie nehmen
    const r = await Promise.race([net.catch(() => null), slow]);
    return r || await c.match(e.request) || net;
  })());
});

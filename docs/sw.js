// Keeps a copy of the app so it still opens without internet. Always tries the newest version first.
const CACHE = 'memonote-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  url.search = ''; // shared links arrive in the address, and must not be stored
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(url.href, copy))); }
    return res;
  }).catch(async () => (await caches.match(url.href)) || Response.error()));
});

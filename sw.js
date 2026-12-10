// আমার হিসাব খাতা — অফলাইন সাপোর্ট (Version 1, cache v3)
const CACHE = 'hisab-khata-v3';
const SHELL = ['./', './index.html', './manifest.webmanifest', './config.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/favicon-32.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== 'hisab-data').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // ফন্ট: একবার নামালে ক্যাশ থেকে
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
    })));
    return;
  }
  if (url.origin !== location.origin) return; // Google লগইন/Drive সরাসরি নেটওয়ার্কে
  // নিজের ফাইল: আগে নেটওয়ার্ক (ব্রাউজারের ১০ মিনিটের পুরনো কপি এড়িয়ে), না পেলে ক্যাশ
  e.respondWith(fetch(url.href, { cache: 'no-cache', credentials: 'same-origin' }).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
  }).catch(() => caches.match(req).then(hit => hit || caches.match('./index.html'))));
});

// প্রতিদিনের রিমাইন্ডার (ফোন যখন নিজে থেকে চালায়)
self.addEventListener('periodicsync', e => {
  if (e.tag !== 'hisab-daily') return;
  e.waitUntil((async () => {
    const now = new Date();
    if (now.getHours() < 8) return;
    const t = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
    const c = await caches.open('hisab-data');
    const seen = await c.match('notified.txt');
    if (seen && (await seen.text()) === t) return;
    const r = await c.match('reminders.json');
    if (!r) return;
    const list = (await r.json()).filter(x => x.date <= t);
    if (!list.length) return;
    await self.registration.showNotification('আজকের পাওনা-দেনা', {
      body: list.slice(0, 4).map(x => '• ' + x.text).join('\n') + (list.length > 4 ? '\nআরও ' + (list.length - 4) + 'টি' : ''),
      icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'hisab-today'
    });
    await c.put('notified.txt', new Response(t));
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => ws.length ? ws[0].focus() : self.clients.openWindow('./')));
});

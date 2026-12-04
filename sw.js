const FILES = ['./', 'index.html', 'style.css', 'script.js', 'manifest.json'];
self.addEventListener('install', e => e.waitUntil(caches.open('sos-v1').then(c => c.addAll(FILES))));
self.addEventListener('fetch', e => e.respondWith(fetch(e.request).catch(() => caches.match(e.request))));

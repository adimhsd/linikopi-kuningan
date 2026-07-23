const CACHE_NAME = 'linikopi-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/favicon.png',
  '/coffee_cup_icon.png',
  '/hero_bg.png',
  '/caffe_latte.png',
  '/manual_brew.png',
  '/signature_drink.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(ASSETS);
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  // Only cache GET requests
  if (event.request.method !== 'GET') return;

  // Exclude Firebase Analytics requests from cache
  if (event.request.url.includes('google-analytics') || event.request.url.includes('google.com')) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, networkResponse.clone());
          });
        }
        return networkResponse;
      }).catch(() => {
        // Silent catch for offline fetch failures
      });

      return cachedResponse || fetchPromise;
    })
  );
});

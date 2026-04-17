// Service Worker — CBT Seleksi
const CACHE_NAME = 'cbt-seleksi-v3';
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/exam.html',
    '/result.html',
    '/admin.html',
    '/js/config.js',
    '/js/tailwind-config.js',
    '/js/app.js',
    '/js/exam.js',
    '/js/result.js',
    '/js/admin.js',
    '/manifest.json',
];

// Install: Pre-cache static assets
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(STATIC_ASSETS);
        }).catch(() => {
            // Ignore cache errors during install
        })
    );
    self.skipWaiting();
});

// Activate: Clean old caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
            );
        })
    );
    self.clients.claim();
});

// Fetch: Network-first for API, cache-first for static
self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);

    // Skip non-GET requests
    if (event.request.method !== 'GET') return;

    // Skip ALL cross-origin requests (Google APIs, CDNs, fonts, etc.)
    if (url.origin !== self.location.origin) return;

    // Cache-first for local static assets
    event.respondWith(
        caches.match(event.request).then((cached) => {
            if (cached) return cached;

            // USE RAW FETCH: DO NOT add { redirect: 'follow' } here!
            // Passing it causes "a redirected response was used for a request whose redirect mode is not 'follow'"
            return fetch(event.request).then((response) => {
                // Only cache valid, basic responses (prevent caching opaque/redirected errors)
                if (
                    response.ok &&
                    !response.redirected &&
                    response.type === 'basic'
                ) {
                    const clone = response.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(event.request, clone);
                    });
                }
                return response;
            }).catch(() => {
                // Offline fallback for page navigations
                if (event.request.mode === 'navigate') {
                    // Try to return the exact page if we have it, else fallback to index
                    return caches.match(url.pathname).then(page => {
                        return page || caches.match('/index.html');
                    });
                }
            });
        })
    );
});

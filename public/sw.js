const CACHE_NAME = "pss-2027-cache-v2";  // change this for any future updation
const ASSETS_TO_CACHE = [
  "/",
  "/favicon.ico",
];

// Install event: Precache base assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Activate event: Clean up old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clientsClaim();
});

// Fetch event: Apply Stale-While-Revalidate caching for local static assets
self.addEventListener("fetch", (event) => {
  const { request } = event;
  
  // Only handle GET requests
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Only handle requests to the same origin
  if (url.origin !== self.location.origin) return;

  // Do NOT cache Next.js internal files, api endpoints, or dev server assets
  if (
    url.pathname.startsWith("/_next/") || 
    url.pathname.startsWith("/api/") ||
    url.pathname.includes("webpack") ||
    url.pathname.includes("hot-update")
  ) {
    return;
  }

  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      // If we have a cached version, serve it and fetch in the background to revalidate
      if (cachedResponse) {
        fetch(request)
          .then((networkResponse) => {
            if (networkResponse.status === 200) {
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(request, networkResponse);
              });
            }
          })
          .catch(() => {
            // Background fetch failed or offline; ignore
          });
        return cachedResponse;
      }

      // If not cached, fetch from network
      return fetch(request)
        .then((networkResponse) => {
          // Cache successful responses for static assets and page layouts
          if (
            networkResponse.status === 200 &&
            (url.pathname.match(/\.(js|css|png|jpg|jpeg|gif|svg|ico|woff|woff2)$/) ||
              request.destination === "document")
          ) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, responseToCache);
            });
          }
          return networkResponse;
        })
        .catch((err) => {
          // If network fetch fails and user was requesting a page, return the cached root
          if (request.destination === "document") {
            return caches.match("/");
          }
          throw err;
        });
    })
  );
});

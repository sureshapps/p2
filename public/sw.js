// Minimal offline support for the installed app.
// Bump CACHE_NAME when the shell files below change.
const CACHE_NAME = "suresh-pwa-v1";
const SHELL = [
  "/",
  "/index.html",
  "/manifest.webmanifest",
  "/media.jpeg",
  "/icon-192.png",
  "/icon-512.png",
  "/favicon-32.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function putInCache(request, response) {
  if (response.ok) {
    const copy = response.clone();
    caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
  }
  return response;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  // Leave cross-origin requests (fonts, external APIs) to the network.
  if (new URL(request.url).origin !== self.location.origin) return;

  // Pages: try the network first so new deploys show up; fall back to the cache offline.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => putInCache("/", response))
        .catch(() => caches.match("/index.html"))
    );
    return;
  }

  // Assets (hashed JS/CSS, images, CV): serve from cache, fetch and store on a miss.
  event.respondWith(
    caches.match(request).then((hit) => hit || fetch(request).then((response) => putInCache(request, response)))
  );
});

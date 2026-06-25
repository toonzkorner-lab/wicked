self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
  // Basic passthrough fetch handler to satisfy PWA install requirements
  // In a real PWA, you'd cache assets here
  e.respondWith(fetch(e.request).catch(() => new Response('Network error', { status: 503 })));
});

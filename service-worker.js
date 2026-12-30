// Retire the legacy network cache without touching unrelated origin storage.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()))
self.addEventListener('activate', event => event.waitUntil(
  caches.delete('pct-gozilab-v2').then(() => self.registration.unregister())
))

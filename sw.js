// Minimal service worker — enables "install to home screen" without caching,
// so the admin is always served fresh (no stale builds after a deploy).
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){ /* passthrough — let the network handle every request */ });

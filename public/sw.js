/* JobGuru World app worker.
   It no longer steps in when a page or file is opened: that made pages wait about 10 seconds
   on some computers before anything came (measured 25 Dec 2026: 0.1 s without it, 10.2 s with it).
   Scripts, styles and icons are already kept by the browser itself (see Cache-Control in vercel.json).
   There must be no "fetch" listener here. This version also clears the copies the old one saved. */
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("jg-")).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

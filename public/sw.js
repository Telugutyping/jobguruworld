/* JobGuru World app worker.
   Pages and job lists always come from the network first, so nothing goes stale.
   Only the app's own fixed files (scripts, styles, icons) are kept for speed,
   and a saved copy of a page is shown only when the phone is offline. */
const VER = "jg-v2";
const SHELL = ["/", "/icon-192.png", "/icon-512.png", "/site.webmanifest"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VER).then(c => c.addAll(SHELL)).catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VER).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const fixedFile = url =>
  url.pathname.startsWith("/static/") ||
  /^\/(icon-[a-z0-9-]+|apple-touch-icon|favicon)\.(png|ico)$/.test(url.pathname) ||
  url.pathname.startsWith("/slides/");

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;          // Supabase, Clarity, translator: untouched
  if (url.pathname.startsWith("/api/") || url.pathname === "/sw.js") return;

  // Pages: network first, saved copy only when offline
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then(res => {
          if (res.ok) { const copy = res.clone(); caches.open(VER).then(c => c.put(req, copy)); }
          return res;
        })
        .catch(() => caches.match(req).then(r => r || caches.match("/")))
    );
    return;
  }

  // Fixed files (names change when they change): saved copy first
  if (fixedFile(url)) {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(VER).then(c => c.put(req, copy)); }
        return res;
      }))
    );
  }
});

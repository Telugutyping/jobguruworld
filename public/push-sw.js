/* JobGuru World job alerts (owner's yes needed before live, Dec 27 2026).
   This worker only shows alerts and opens the job when one is tapped. Its scope is /push-alerts/, so it never
   controls the site's pages: no saved copies, no "fetch" listener, no phone-app mode. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "JobGuru World", {
    body: d.body || "", icon: "/icon-192.png", tag: d.tag || undefined, data: { url: d.url || "https://www.jobguruworld.com/" }
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  let url = (e.notification.data && e.notification.data.url) || "/";
  try { const u = new URL(url, self.location.origin); url = u.origin === self.location.origin ? u.href : "/"; } catch (x) { url = "/"; }
  e.waitUntil(self.clients.openWindow(url));
});

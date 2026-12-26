/* JobGuru World: phone-app mode is off (owner's yes, 26 Dec 2026), so links from WhatsApp open in the browser
   and never wait on the app's start screen. Phones that still have this worker clear its saved copies and remove it.
   There must be no "fetch" listener here. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.map(k => caches.delete(k))))
      .then(() => self.registration.unregister())
  );
});

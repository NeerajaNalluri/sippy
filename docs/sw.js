// Sippy service worker: lets the "Thank you!" / "Later" buttons on the
// Windows notification work without switching back to the browser.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const action = e.action || "open";
  e.waitUntil((async () => {
    const tabs = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const tab = tabs[0];
    if (tab) {
      tab.postMessage({ type: "sippy", action });
      if (action === "open") return tab.focus();
      return;
    }
    return self.clients.openWindow(action === "open" ? "./" : "./?action=" + action);
  })());
});

// Service worker mínimo: hace la Biblioteca instalable (necesario para aparecer en «Compartir»).
// No guarda nada en caché: siempre se carga la versión publicada.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method === "GET" && new URL(e.request.url).origin === location.origin) {
    e.respondWith(fetch(e.request));
  }
});

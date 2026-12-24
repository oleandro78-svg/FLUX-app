// La pantalla siempre se pide a la red, así cada versión nueva se ve al abrir.
// Solo sin conexión se usa la última copia guardada. Nunca guarda datos de Supabase.
const CAJA = "flux-pantalla-1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.mode !== "navigate") return;
  e.respondWith((async () => {
    const caja = await caches.open(CAJA);
    try {
      const r = await fetch(e.request);
      if (r.ok) await caja.put("./", r.clone());
      return r;
    } catch {
      return (await caja.match("./")) || Response.error();
    }
  })());
});

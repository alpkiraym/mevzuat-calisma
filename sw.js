// Önce ağdan dener, bağlantı yoksa son kaydedilen sürümü açar.
const AD = "defter-1", D = ["./", "stil.css", "veri.js", "uygulama.js", "desen.svg", "simge.svg", "manifest.webmanifest"];
self.addEventListener("install", e => e.waitUntil(caches.open(AD).then(c => c.addAll(D)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("defter-") && x !== AD).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(AD).then(c => c.put(e.request, k))); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error())));
});

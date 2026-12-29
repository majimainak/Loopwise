// Cache only application files. Transaction histories stay in memory.
const version = "loopwise-web-3";
self.oninstall = event => event.waitUntil(self.skipWaiting());
self.onactivate = event => event.waitUntil((async () => {
  for (const name of await caches.keys()) {
    if (name.startsWith("loopwise-") && name !== version) await caches.delete(name);
  }
  await self.clients.claim();
})());
self.onfetch = event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin || url.search) return;
  if (!/^\/(index\.html|js\/[a-z-]+\.js|css\/[a-z-]+\.css|\d+\.png|app\.webmanifest)?$/.test(url.pathname)) return;
  event.respondWith((async () => {
    const cache = await caches.open(version);
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    } catch {
      return (await cache.match(request)) || Response.error();
    }
  })());
};

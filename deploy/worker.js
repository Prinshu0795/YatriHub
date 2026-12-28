// Injected at build time: version and shell. Never store account, API or map responses.
self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(version);
      await cache.addAll(
        shell.map(
          (url) => new Request(url, { cache: "reload", credentials: "omit" }),
        ),
      );
      await self.skipWaiting();
    })(),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith("yatri-") && key !== version)
          await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});
self.addEventListener("fetch", (event) => {
  const req = event.request,
    url = new URL(req.url);
  if (
    req.method !== "GET" ||
    url.origin !== self.location.origin ||
    url.pathname.startsWith("/api/")
  )
    return;
  const nav = req.mode === "navigate" && !url.pathname.includes(".");
  if (
    !nav &&
    !shell.includes(url.pathname) &&
    !/^\/(atlas\/[pt]-[a-z0-9-]+\.json|images\/[a-z-]+\.webp)$/.test(
      url.pathname,
    )
  )
    return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(version);
      const key = nav ? "/index.html" : url.pathname;
      const hit = await cache.match(key);
      if (nav && hit) {
        // Some mobile browsers still report navigator.onLine after losing internet.
        try {
          const fresh = await fetch("/index.html", {
            cache: "no-store",
            signal: AbortSignal.timeout(3500),
          });
          if (
            fresh.ok &&
            fresh.headers.get("content-type")?.includes("text/html")
          )
            return fresh;
        } catch {
          /* Fall back to the installed shell. */
        }
        const headers = new Headers(hit.headers);
        for (const key of [
          "content-encoding",
          "content-length",
          "transfer-encoding",
        ])
          headers.delete(key);
        return new Response(
          (await hit.text()).replace("<html", "<html data-offline"),
          { headers },
        );
      }
      if (hit) return hit;
      const res = await fetch(req);
      if (
        res.ok &&
        !nav &&
        /application\/json|image\/webp/.test(
          res.headers.get("content-type") || "",
        )
      ) {
        try {
          const extra = (await cache.keys()).filter(
            (r) => !shell.includes(new URL(r.url).pathname),
          );
          if (extra.length >= 22) await cache.delete(extra[0]);
          await cache.put(key, res.clone());
        } catch {
          /* Storage pressure should never break online results. */
        }
      }
      return res;
    })(),
  );
});

// Service Worker: macht die App offline nutzbar.
// Eigene Dateien: stale-while-revalidate (sofort aus dem Cache, im Hintergrund aktualisieren).
// CDN (KaTeX, Supabase-SDK): cache-first. Supabase-API: nie cachen.
const VERSION = 'pt-v1';
const CORE = ['./', './index.html', './styles.css', './manifest.webmanifest', './icons/icon.svg', './icons/icon-192.png', './src/app.js'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.endsWith('supabase.co') || url.hostname.endsWith('supabase.in')) return;

  if (url.origin === location.origin) {
    // Navigationsanfragen (inkl. ?code=…) immer auf index.html abbilden
    const key = req.mode === 'navigate' ? './index.html' : req;
    e.respondWith(
      caches.open(VERSION).then(async (c) => {
        const cached = await c.match(key, { ignoreSearch: req.mode === 'navigate' });
        const fresh = fetch(req).then((res) => {
          if (res.ok) c.put(key, res.clone());
          return res;
        }).catch(() => cached);
        return cached || fresh;
      })
    );
    return;
  }

  if (url.hostname === 'cdn.jsdelivr.net') {
    e.respondWith(
      caches.open(VERSION).then(async (c) => {
        const cached = await c.match(req);
        if (cached) return cached;
        const res = await fetch(req);
        if (res.ok || res.type === 'opaque') c.put(req, res.clone());
        return res;
      })
    );
  }
});

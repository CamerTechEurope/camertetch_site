// Réserve locale : les pages et photos déjà vues restent lisibles sans réseau. Le réseau passe toujours en premier pour les pages.
const PAGES = "pages-1", FIXES = "fixes-1", MAX = 260;
self.addEventListener("install", (e) => { e.waitUntil(caches.open(PAGES).then((c) => c.addAll(["/hors-connexion.html"])).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== PAGES && n !== FIXES).map((n) => caches.delete(n)))).then(() => self.clients.claim())); });
const range = async (nom, r, rep) => { const c = await caches.open(nom); await c.put(r, rep); const k = await c.keys(); if (k.length > MAX) await Promise.all(k.slice(0, k.length - MAX).map((q) => c.delete(q))); };
self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || r.headers.has("range") || u.pathname.startsWith("/video/")) return;
  // Fichiers au nom unique : ils ne changent jamais, la copie locale suffit.
  if (u.pathname.startsWith("/_next/static/") || u.pathname.startsWith("/opt/")) {
    e.respondWith(caches.match(r).then((m) => m || fetch(r).then((rep) => { if (rep.ok) e.waitUntil(range(FIXES, r, rep.clone()).catch(() => {})); return rep; })));
    return;
  }
  if (r.mode !== "navigate") return;
  e.respondWith((async () => {
    const garde = await caches.match(r, { ignoreSearch: true });
    const reseau = fetch(r).then((rep) => { if (rep.ok && !rep.redirected) e.waitUntil(range(PAGES, u.pathname, rep.clone()).catch(() => {})); return rep; });
    try {
      // Page déjà vue et réseau muet depuis six secondes : on montre la copie.
      return await (garde ? Promise.race([reseau, new Promise((_, non) => setTimeout(non, 6000))]) : reseau);
    } catch { reseau.catch(() => {}); return garde || (await caches.match("/hors-connexion.html")) || Response.error(); }
  })());
});

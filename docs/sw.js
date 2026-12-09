// Service worker: guarda o jogo no celular para abrir rápido (e sem internet no modo 1 jogador).
// Estratégia "rede primeiro": quando há internet, sempre pega a versão nova.
const CACHE = 'jpcart-mxfhak0k';
const FILES = ["./","index.html","controller.html","styles.css?v=mxfhak0k","controller.css?v=mxfhak0k","js/game.0.js?v=mxfhak0k","js/game.1.js?v=mxfhak0k","js/game.2.js?v=mxfhak0k","js/game.3.js?v=mxfhak0k","js/game.4.js?v=mxfhak0k","js/game.5.js?v=mxfhak0k","js/game.6.js?v=mxfhak0k","js/game.7.js?v=mxfhak0k","controller.js?v=mxfhak0k","manifest.webmanifest","icons/icon-180.png","icons/icon-192.png","icons/icon-512-maskable.png","icons/icon-512.png","assets/title-blur.jpg","assets/title.jpg","assets/voz-julia.m4a"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }))
  );
});

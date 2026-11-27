const PREFIX = 'curso_amt2018-';
const CACHE = PREFIX + 'v3';
const ASSETS = ["./", "./index.html", "./manifest.json", "./icons/apple-touch-icon.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./img/amt-remoto.webp", "./img/amt2018.webp", "./img/apps.webp", "./img/bateria.webp", "./img/bootloader.webp", "./img/botoes.webp", "./img/end-teclado.webp", "./img/fonte.webp", "./img/fxo-linha.webp", "./img/fxo-terra.webp", "./img/fxo.webp", "./img/led-mod.webp", "./img/logo-vegas.png", "./img/placa.webp", "./img/receptor.webp", "./img/resistor-local.webp", "./img/resumo-28.webp", "./img/resumo-29.webp", "./img/resumo-30.webp", "./img/resumo-31.webp", "./img/resumo-32.webp", "./img/resumo-33.webp", "./img/resumo-34.webp", "./img/resumo-35.webp", "./img/resumo-36.webp", "./img/resumo-37.webp", "./img/saida-aux.webp", "./img/shield.webp", "./img/sirene.webp", "./img/status.webp", "./img/teclado.webp", "./img/xar-jp1-4.webp", "./img/xar-jp5-6.webp", "./img/xar-jp7.webp", "./img/xg-chips.webp", "./img/xg.webp", "./img/zona0.webp", "./img/zona1.webp", "./img/zona2.webp", "./img/zona3.webp", "./img/zona4.webp", "./img/zona5.webp", "./img/zona6.webp", "./img/zona7.webp"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(ASSETS.map(a => c.add(a)))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok && (req.url.startsWith(self.location.origin) || req.url.includes('fonts.g'))) {
      const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy));
    }
    return r;
  })));
});

const PREFIX = 'curso_amt2018-';
const CACHE = PREFIX + 'v1';
const ASSETS = ["./", "./index.html", "./manifest.json", "./icons/apple-touch-icon.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./img/amt2018.webp", "./img/logo-vegas.png", "./img/p009-001.webp", "./img/p009-002.webp", "./img/p010-003.webp", "./img/p010-004.webp", "./img/p010-005.webp", "./img/p010-006.webp", "./img/p010-007.webp", "./img/p010-008.webp", "./img/p010-009.webp", "./img/p011-010.webp", "./img/p011-011.webp", "./img/p012-012.webp", "./img/p012-013.webp", "./img/p012-014.webp", "./img/p013-015.webp", "./img/p013-016.webp", "./img/p013-017.webp", "./img/p013-018.webp", "./img/p013-019.webp", "./img/p014-020.webp", "./img/p015-021.webp", "./img/p015-022.webp", "./img/p016-023.webp", "./img/p017-024.webp", "./img/p018-025.webp", "./img/p018-026.webp", "./img/p019-027.webp", "./img/p019-028.webp", "./img/p019-029.webp", "./img/p020-030.webp", "./img/p021-031.webp", "./img/p022-032.webp", "./img/p024-033.webp", "./img/p024-034.webp", "./img/p025-035.webp", "./img/p025-036.webp", "./img/p026-037.webp", "./img/p026-038.webp", "./img/p027-039.webp", "./img/p027-040.webp", "./img/p028-041.webp", "./img/p028-042.webp", "./img/p029-043.webp", "./img/p030-044.webp", "./img/p030-045.webp", "./img/p031-046.webp", "./img/p032-047.webp", "./img/p042-048.webp", "./img/p043-049.webp", "./img/p043-050.webp", "./img/p045-051.webp", "./img/p046-052.webp", "./img/p046-053.webp", "./img/p049-054.webp", "./img/p050-055.webp", "./img/p058-056.webp", "./img/p060-057.webp", "./img/p061-058.webp", "./img/p061-059.webp", "./img/p061-060.webp", "./img/p062-061.webp", "./img/p062-062.webp", "./img/p063-063.webp", "./img/p063-064.webp", "./img/p064-065.webp", "./img/p065-066.webp", "./img/p066-067.webp", "./img/p066-068.webp", "./img/p067-069.webp", "./img/p067-070.webp", "./img/p068-071.webp", "./img/p068-072.webp", "./img/p068-073.webp", "./img/p069-074.webp", "./img/p070-075.webp", "./img/p070-076.webp", "./img/p071-077.webp", "./img/p072-078.webp", "./img/p072-079.webp", "./img/p072-080.webp", "./img/p073-081.webp", "./img/p073-082.webp", "./img/p073-083.webp", "./img/p074-084.webp", "./img/p074-085.webp", "./img/p076-086.webp", "./img/p076-087.webp", "./img/p079-088.webp", "./img/p079-089.webp", "./img/p080-090.webp", "./img/p081-091.webp", "./img/p082-092.webp", "./img/p083-093.webp", "./img/p084-094.webp", "./img/p084-095.webp", "./img/p085-096.webp", "./img/p086-097.webp", "./img/p086-098.webp", "./img/p086-099.webp", "./img/p088-100.webp", "./img/p088-101.webp", "./img/p090-102.webp", "./img/p092-103.webp", "./img/p092-104.webp", "./img/p092-105.webp", "./img/p093-106.webp", "./img/p093-107.webp", "./img/p094-108.webp", "./img/p094-109.webp", "./img/p096-110.webp", "./img/p096-111.webp", "./img/p097-112.webp", "./img/p097-113.webp", "./img/p097-114.webp", "./img/p097-115.webp", "./img/p098-116.webp", "./img/p098-117.webp", "./img/p098-118.webp", "./img/p100-119.webp", "./img/p103-120.webp", "./img/p103-121.webp", "./img/shield.webp"];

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

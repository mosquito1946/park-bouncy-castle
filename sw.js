// Inflatable Lab: keeps a copy so the game can open without a connection.
// The page itself always comes from the internet when it can, so that everyone gets the newest version. Friends need matching versions to play together.
const STORE = 'inflatable-lab-1';
const LIBS = ['https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js', 'https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js']; // fixed versions, so a kept copy never goes stale
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png'];
const PAGE = new URL('./', self.location).href;

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(STORE).then(c => Promise.allSettled([
    ...FILES.map(u => c.add(new Request(u, { cache: 'reload' }))),
    ...LIBS.map(u => c.add(new Request(u, { mode: 'cors', credentials: 'omit' })))
  ])));
});
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('inflatable-lab-') && n !== STORE).map(n => caches.delete(n)))).then(() => self.clients.claim())
));

async function page() {
  const store = await caches.open(STORE), kept = await store.match(PAGE);
  const fresh = fetch(PAGE, { cache: 'no-cache' }).then(async r => { if (r.ok) await store.put(PAGE, r.clone()); return r; });
  if (!kept) return fresh;
  fresh.catch(() => {});
  const late = new Promise(done => setTimeout(done, 6000)); // a connection too slow to use counts as none
  try { const r = await Promise.race([fresh, late]); return r && r.ok ? r : kept; } catch { return kept; }
}
async function keptFirst(request) {
  const store = await caches.open(STORE), kept = await store.match(request.url);
  if (kept) return kept;
  const r = await fetch(request); if (r.ok && r.type !== 'opaque') await store.put(request.url, r.clone()); return r;
}
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const at = r.url.split(/[?#]/)[0];
  if (r.mode === 'navigate' && (at === PAGE || at === PAGE + 'index.html')) e.respondWith(page());
  else if (LIBS.includes(r.url) || at.startsWith(PAGE + 'icons/') || at === PAGE + 'manifest.webmanifest') e.respondWith(keptFirst(r));
});

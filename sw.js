// Inflatable Lab: keeps a copy so the site and the game can open without a connection.
// Pages always come from the internet when they can, so that everyone gets the newest version. Friends need matching versions to play together.
const HERE = new URL('./', self.location).href, MINE = HERE.endsWith('/beta/') ? 'lab-beta-' : 'inflatable-lab-', STORE = MINE + '2'; // the beta keeps its own copies
const LIBS = ['https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js', 'https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js']; // fixed versions, so a kept copy never goes stale
const PAGES = ['', 'play.html', 'guide.html', 'news.html', 'site.css', 'site.js'].map(p => HERE + p);
const FILES = ['manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png'].map(p => HERE + p);

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(STORE).then(c => Promise.allSettled([
    ...PAGES.concat(FILES).map(u => c.add(new Request(u, { cache: 'reload' }))),
    ...LIBS.map(u => c.add(new Request(u, { mode: 'cors', credentials: 'omit' })))
  ])));
});
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(n => n.startsWith(MINE) && n !== STORE).map(n => caches.delete(n)))).then(() => self.clients.claim())
));

async function newest(at) {
  const store = await caches.open(STORE), kept = await store.match(at);
  const fresh = fetch(at, { cache: 'no-cache' }).then(async r => { if (r.ok) await store.put(at, r.clone()); return r; });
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
  let at = r.url.split(/[?#]/)[0]; if (at === HERE + 'index.html') at = HERE;
  if (PAGES.includes(at)) e.respondWith(newest(at));
  else if (LIBS.includes(r.url) || FILES.includes(at) || at.startsWith(HERE + 'pics/')) e.respondWith(keptFirst(r));
});

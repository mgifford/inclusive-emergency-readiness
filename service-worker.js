---
---
// Service worker: keeps the site usable without internet.
//
// It lives at the site root because a service worker only covers pages in its
// own folder and below. All paths are relative, so forks need no changes here.
//
// - Saves the pages below on the first visit, and every other page as it is read.
// - Pages: tries the network first so guidance stays current. Uses the saved copy
//   when there is no connection or the network takes longer than NETWORK_WAIT.
// - Styles, scripts and images: uses the saved copy at once and refreshes it for
//   next time, so a slow network holds a page up only once.

const PREFIX = 'resilience-comms-';
const ESSENTIAL_CACHE = PREFIX + 'essential-{{ site.time | date: "%s" }}';
const VISITED_CACHE = PREFIX + 'visited';
const NETWORK_WAIT = 4000;

const ESSENTIAL = [
  './',
  'offline.html',
  'crisis.html',
  'crisis-templates.html',
  'crisis-disabilities.html',
  'crisis-easy-read.html',
  'crisis-disabilities-easy-read.html',
  'assets/css/emergency.css',
  'assets/css/print.css',
  'assets/js/mode-toggle.js'
].map((path) => new URL(path, self.registration.scope).href);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(ESSENTIAL_CACHE)
      // "no-cache" asks the server whether each file changed, and downloads only those that did.
      .then((cache) => cache.addAll(ESSENTIAL.map((url) => new Request(url, { cache: 'no-cache' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    // Other projects can share this web address, so remove only this site's old caches.
    for (const name of await caches.keys()) {
      if (name.startsWith(PREFIX) && name !== ESSENTIAL_CACHE && name !== VISITED_CACHE) await caches.delete(name);
    }
    // The new essential copies replace older ones saved while browsing.
    const visited = await caches.open(VISITED_CACHE);
    await Promise.all(ESSENTIAL.map((url) => visited.delete(url)));
    await self.clients.claim();
    // The page that was open during the first install was not saved yet.
    const pages = await self.clients.matchAll({ type: 'window' });
    await Promise.all(pages.map((page) => visited.add(page.url.split('#')[0]).catch(() => {})));
  })());
});

async function findSaved(request) {
  for (const name of [VISITED_CACHE, ESSENTIAL_CACHE]) {
    const saved = await (await caches.open(name)).match(request, { ignoreSearch: true });
    if (saved) return saved;
  }
  return undefined;
}

async function respond(request, network) {
  if (request.mode !== 'navigate') return (await findSaved(request)) || network;

  const wait = new Promise((resolve) => setTimeout(resolve, NETWORK_WAIT));
  const early = await Promise.race([network.catch(() => null), wait]);
  if (early && early.status < 500) return early;

  const saved = await findSaved(request);
  if (saved) return saved;

  try {
    return await network; // Slow, but nothing is saved: keep waiting.
  } catch (error) {
    const offline = await findSaved(new URL('offline.html', self.registration.scope).href);
    if (offline) return offline;
    throw error;
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;

  const network = fetch(request);
  event.respondWith(respond(request, network));
  event.waitUntil(network.then(async (response) => {
    if (response.status !== 200 || response.type !== 'basic') return;
    // Copy at once: a body can be read only one time, and the page needs it too.
    const copy = response.clone();
    await (await caches.open(VISITED_CACHE)).put(request, copy);
  }).catch(() => {}));
});

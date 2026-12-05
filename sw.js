/* Offline support: precache every file of the site; cache Google Fonts at first use. Regenerate the list when files change. */
const CACHE = 'pn-99203cb98e';
const FILES = [
  './',
  './app.css',
  './app.js',
  './content/p201-21-q.js',
  './content/p201-21.js',
  './content/p201-22-q.js',
  './content/p201-22.js',
  './content/p201-23-q.js',
  './content/p201-23.js',
  './content/p201-24-q.js',
  './content/p201-24.js',
  './content/p201-25-q.js',
  './content/p201-25.js',
  './content/p201-26-q.js',
  './content/p201-26.js',
  './content/p201-27-q.js',
  './content/p201-27.js',
  './content/p201-28-q.js',
  './content/p201-28.js',
  './content/p201-29-q.js',
  './content/p201-29.js',
  './content/p201-30-q.js',
  './content/p201-30.js',
  './content/p221-1-q.js',
  './content/p221-1.js',
  './content/p221-2-q.js',
  './content/p221-2.js',
  './content/p221-3-q.js',
  './content/p221-3.js',
  './content/p221-4-q.js',
  './content/p221-4.js',
  './content/p221-5-q.js',
  './content/p221-5.js',
  './content/p221-6-q.js',
  './content/p221-6.js',
  './content/p221-7-q.js',
  './content/p221-7.js',
  './figs/p201/S23-12.jpg',
  './figs/p201/S23-16.jpg',
  './figs/p201/S23-25.jpg',
  './figs/p201/S23-44.jpg',
  './figs/p201/S23-87.jpg',
  './figs/p201/S25-45.jpg',
  './figs/p201/S25-47.jpg',
  './figs/p201/S26-19.jpg',
  './figs/p201/S26-76.jpg',
  './figs/p201/S27-71.jpg',
  './figs/p201/S28-31.jpg',
  './figs/p201/S28-41.jpg',
  './figs/p201/S28-43.jpg',
  './figs/p201/S29-51.jpg',
  './figs/p201/S29-78.jpg',
  './figs/p201/S30-13.jpg',
  './figs/p201/S30-17.jpg',
  './figs/p201/S30-5.jpg',
  './figs/p201/S31-13.jpg',
  './figs/p201/S31-26.jpg',
  './figs/p201/S31-74.jpg',
  './icon-192.png',
  './icon-512.png',
  './index.html',
  './manifest.webmanifest',
  './vendor/mathjax/tex-svg.js'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
    }).catch(() => caches.match('./index.html'))));
  } else if (url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com')) {
    e.respondWith(caches.open('pn-fonts').then(c => c.match(req).then(r => r || fetch(req).then(res => { c.put(req, res.clone()); return res; }))));
  }
});

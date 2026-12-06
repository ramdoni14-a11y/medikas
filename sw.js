/**
 * Service worker MediKas Pro (PWA penuh di GitHub Pages).
 *
 * - Cangkang aplikasi (index.html, config.js, manifest, ikon) disimpan di perangkat
 *   sehingga aplikasi tetap terbuka saat offline.
 * - Font & Chart.js dari CDN disimpan saat pertama kali dimuat.
 * - Permintaan data ke Google Apps Script TIDAK disentuh (selalu langsung ke server).
 *   Data terakhir untuk mode offline disimpan oleh aplikasi sendiri (localStorage).
 *
 * Setiap kali file di repo diubah, naikkan VERSI agar semua perangkat memperbarui cache.
 */
const VERSI = 'medikas-v2';
const CACHE_APP = VERSI + '-app';
const CACHE_CDN = VERSI + '-cdn';

const CANGKANG = [
  './',
  './index.html',
  './config.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-192.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-48.png'
];

const HOST_CDN = ['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_APP)
      .then((cache) => cache.addAll(CANGKANG))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_APP && k !== CACHE_CDN).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

/** Jaringan dulu, jatuh ke cache saat offline (untuk halaman & config). */
function jaringanDulu(req, kunciCache) {
  return fetch(req)
    .then((res) => {
      if (res.ok) {
        const salinan = res.clone();
        caches.open(CACHE_APP).then((c) => c.put(kunciCache || req, salinan));
      }
      return res;
    })
    .catch(() => caches.match(kunciCache || req, { ignoreSearch: true }));
}

/** Cache dulu, perbarui diam-diam di belakang (untuk CDN & ikon). */
function cacheDulu(req, namaCache) {
  return caches.open(namaCache).then((cache) =>
    cache.match(req).then((hit) => {
      const ambil = fetch(req)
        .then((res) => {
          if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
          return res;
        })
        .catch(() => hit);
      return hit || ambil;
    })
  );
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return; // API Apps Script memakai POST → tidak disentuh

  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    if (req.mode === 'navigate') {
      event.respondWith(jaringanDulu(req, './index.html'));
    } else if (url.pathname.endsWith('/config.js') || url.pathname.endsWith('/index.html')) {
      event.respondWith(jaringanDulu(req));
    } else {
      event.respondWith(cacheDulu(req, CACHE_APP));
    }
    return;
  }

  if (HOST_CDN.indexOf(url.hostname) !== -1) {
    event.respondWith(cacheDulu(req, CACHE_CDN));
  }
  // Host lain (Google Apps Script, Google Drive) → langsung ke jaringan
});

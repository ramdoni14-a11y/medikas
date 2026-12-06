/**
 * Service worker MediKas Pro (pembungkus PWA).
 *
 * Hanya menyimpan "cangkang" aplikasi (halaman pembungkus, manifest, ikon) agar aplikasi
 * bisa dipasang dan langsung terbuka. Data kas tetap diambil langsung dari Google Apps Script
 * di dalam iframe — permintaan ke domain Google tidak disentuh service worker ini.
 *
 * Setiap kali file pembungkus diubah, naikkan VERSI agar perangkat mengambil versi baru.
 */
const VERSI = 'medikas-shell-v1';

const CANGKANG = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-192.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-48.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSI)
      .then((cache) => cache.addAll(CANGKANG))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSI).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Apps Script & Google: langsung ke jaringan

  // Halaman: coba jaringan dulu (supaya update cepat sampai), jatuh ke cache saat offline
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const salinan = res.clone();
          caches.open(VERSI).then((cache) => cache.put('./index.html', salinan));
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Ikon & manifest: ambil dari cache dulu
  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) {
        const salinan = res.clone();
        caches.open(VERSI).then((cache) => cache.put(req, salinan));
      }
      return res;
    }))
  );
});

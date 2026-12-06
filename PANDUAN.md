# MediKas Pro: PWA penuh di GitHub Pages (Cara B)

Aplikasi berjalan dari GitHub Pages dan mengambil data dari Google Apps Script lewat API.
Google Spreadsheet tetap menjadi tempat penyimpanan data.

Kelebihan dibanding Cara A:
- Bebas masalah "Maaf, saat ini tidak dapat membuka file" karena banyak akun Google di browser.
- Benar-benar terpasang sebagai aplikasi, termasuk di iPhone; sesi login tidak mudah hilang.
- Saat sinyal hilang, aplikasi tetap terbuka dan menampilkan data terakhir.

## Isi folder

| File | Fungsi |
|---|---|
| `index.html` | Aplikasi MediKas Pro |
| `config.js` | **Tempat mengisi URL Web App** (satu-satunya file yang perlu diedit) |
| `manifest.webmanifest` | Nama, warna, dan ikon aplikasi |
| `sw.js` | Service worker: menyimpan aplikasi di HP agar cepat & bisa dibuka offline |
| `icons/` | Ikon aplikasi |

## 1. Perbarui Apps Script

1. Ganti isi **Code.gs** di editor Apps Script dengan versi terbaru (ada fungsi baru `doPost`).
2. **Deploy → Manage deployments** → ikon ✏️ pada deployment yang **aktif**.
3. Pastikan **Jalankan sebagai: Saya** dan **Yang memiliki akses: Siapa saja**.
4. **Versi: Versi baru** → **Deploy**.
5. Salin **URL aplikasi web** (berakhiran `/exec`).

Penting: edit deployment yang sudah ada, jangan buat deployment baru, supaya URL tidak berubah.

## 2. Isi `config.js`

Buka `config.js` dengan Notepad, ganti teks berikut dengan URL dari langkah 1, lalu simpan:

```js
API_URL: 'GANTI_DENGAN_URL_WEB_APP/exec'
```

Contoh:

```js
API_URL: 'https://script.google.com/macros/s/AKfycbzFS4lIjp55h6.../exec'
```

## 3. Unggah ke repo GitHub `medikas`

1. Buka repo `github.com/ramdoni14-a11y/medikas`.
2. **Hapus file lama** dari Cara A (`MediKas-PWA.zip`, dan jika ada: `index.html`, `sw.js`,
   `manifest.webmanifest`, folder `icons`). Caranya: klik file → ikon ⋯ → **Delete file** → Commit.
   (Atau langsung timpa: file dengan nama sama akan diganti saat diunggah.)
3. **Add file → Upload files** → seret **semua isi folder ini** (index.html, config.js, sw.js,
   manifest.webmanifest, PANDUAN.md, dan folder icons) → **Commit changes**.
   Yang diseret adalah *isinya*, bukan folder induknya.
4. **Settings → Pages** → Branch **main**, folder **/ (root)** → **Save** (sekali saja).
5. Tunggu 1–2 menit, buka **https://ramdoni14-a11y.github.io/medikas/**

Jika di halaman login muncul tulisan "Mode demo: alamat server belum diisi", berarti
`config.js` belum terisi benar.

## 4. Pasang di HP

- **Android (Chrome / Samsung Internet)**: buka alamat di atas → login → muncul ajakan
  "Pasang MediKas Pro" → **Pasang**. Atau menu ⋮ → **Install app** / **Tambahkan ke layar utama**.
- **iPhone (Safari)**: ikon **Bagikan** → **Tambahkan ke Layar Utama**.

Jika sebelumnya sudah memasang versi Cara A, hapus dulu ikon lamanya dari layar utama.

## Saat memperbarui

| Yang diubah | Yang dilakukan |
|---|---|
| Code.gs | Edit deployment yang sama → Versi baru → Deploy. Aplikasi di HP otomatis memakai server baru. |
| index.html / file lain di GitHub | Unggah ulang ke repo, lalu naikkan `VERSI` di `sw.js` (misal `medikas-v2`) agar semua HP mengambil versi baru. |
| URL Web App berubah | Edit `config.js` di GitHub (ikon ✏️ di file) → Commit. |

## Catatan

- File **Index.html di Apps Script** boleh tetap ada sebagai cadangan. Jika ingin sama
  persis, ganti isinya dengan `index.html` dari folder ini; file yang sama bekerja di keduanya.
- Data offline hanya untuk **dilihat**. Menambah, mengubah, atau menghapus data tetap butuh internet.
- Data offline disimpan per akun di HP dan dihapus otomatis saat logout.
- Notifikasi muncul saat aplikasi terbuka (pengecekan tiap 30 detik).

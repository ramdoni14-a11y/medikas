# MediKas Pro: Pemasangan PWA (Cara A)

Folder ini adalah "pembungkus" yang membuat Web App Apps Script bisa diinstal seperti aplikasi
di HP, lengkap dengan ikon dan tampilan layar penuh. Data kas tetap diambil dari Apps Script
dan Spreadsheet seperti biasa.

## Isi folder

| File | Fungsi |
|---|---|
| `index.html` | Halaman aplikasi: menampilkan Web App, layar pembuka, layar offline, ajakan pasang |
| `manifest.webmanifest` | Nama, warna, dan ikon aplikasi |
| `sw.js` | Service worker: menyimpan cangkang aplikasi agar bisa diinstal & cepat terbuka |
| `icons/` | Ikon aplikasi dari logo Klinik Rescue Medika |

## 1. Siapkan Web App di Apps Script

1. Buka editor Apps Script → **Deploy → Manage deployments** → ikon pensil (Edit).
2. Pastikan:
   - **Execute as**: Me
   - **Who has access**: **Anyone** (bukan "Anyone with Google account").
     Login Google tidak bisa berjalan di dalam aplikasi terpasang; keamanan data tetap
     dijaga oleh login admin/user di aplikasi.
3. Pilih **Version: New version** → **Deploy**.
4. Salin **Web app URL** (berakhiran `/exec`).

## 2. Isi URL di `index.html`

Buka `index.html`, cari baris ini, lalu ganti dengan URL dari langkah 1:

```js
const APP_URL = 'GANTI_DENGAN_URL_WEB_APP/exec';
```

Contoh:

```js
const APP_URL = 'https://script.google.com/macros/s/AKfycbx.../exec';
```

## 3. Unggah ke GitHub Pages (gratis)

1. Masuk ke github.com → **New repository** → beri nama, misal `medikas` → **Public** → Create.
2. Klik **uploading an existing file** → seret **semua isi folder ini** (termasuk folder `icons`)
   → **Commit changes**.
3. Buka **Settings → Pages** → *Source*: **Deploy from a branch** → Branch **main**, folder **/ (root)** → Save.
4. Tunggu 1–2 menit. Alamat aplikasi: `https://NAMA-AKUN.github.io/medikas/`

Hosting lain (Netlify, Firebase Hosting, atau hosting sendiri) juga bisa, asal memakai **HTTPS**.

## 4. Pasang di HP

- **Android (Chrome)**: buka alamat aplikasi → muncul ajakan "Pasang MediKas Pro" → **Pasang**.
  Jika tidak muncul: menu ⋮ → **Install app** / **Tambahkan ke layar utama**.
- **iPhone (Safari)**: buka alamat aplikasi → ikon **Bagikan** → **Tambahkan ke Layar Utama**.

## Saat memperbarui

- **Code.gs / Index.html (Apps Script)**: cukup deploy versi baru seperti biasa. Aplikasi yang
  sudah terpasang otomatis memakai versi terbaru. URL `/exec` tidak berubah selama Anda
  mengedit deployment yang sama (bukan membuat deployment baru).
- **File di folder ini**: unggah ulang ke GitHub, lalu naikkan angka `VERSI` di `sw.js`
  (misal `medikas-shell-v2`) agar HP mengambil versi baru.

## Batasan

- Butuh internet. Saat offline, aplikasi menampilkan layar "Tidak ada koneksi" dan termuat
  otomatis begitu koneksi kembali.
- Di iPhone, Safari bisa menghapus data login di dalam aplikasi setelah beberapa hari tidak
  dibuka, sehingga perlu login ulang.
- Notifikasi tetap hanya muncul saat aplikasi terbuka.

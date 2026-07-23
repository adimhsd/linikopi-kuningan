# Lini Kopi Kuningan ☕✨

Website landing page premium, responsif, dan interaktif untuk **Lini Kopi Kuningan** — Kafe & Tempat Berkumpul Premium di Kuningan, Jawa Barat. Didesain dengan estetika modern dark-mode menggunakan glassmorphism untuk memberikan impresi visual yang mewah dan profesional kepada pengunjung.

Proyek ini dibuat menggunakan **HTML5**, **Vanilla CSS**, dan **Vanilla JavaScript** dengan bantuan bundler modern **Vite** untuk performa memuat halaman yang sangat cepat serta dukungan **PWA (Progressive Web App)** agar dapat diinstal langsung di perangkat pengguna.

---

## ✨ Fitur Utama

- **Premium & Responsive Design**: Tampilan yang dioptimalkan untuk perangkat seluler, tablet, hingga desktop dengan palet warna dark-mode yang elegan serta tipografi kelas atas (Plus Jakarta Sans & Playfair Display).
- **Interactive Component & Motion**:
  - **Glassmorphic Navbar & Scroll Spy**: Header transparan yang berubah menjadi solid saat digulirkan, lengkap dengan pendeteksi otomatis menu navigasi yang aktif (Scroll Spy).
  - **Scroll Reveal Animations**: Animasi konten yang muncul secara dinamis saat digulirkan menggunakan API berkinerja tinggi `IntersectionObserver`.
  - **Interactive Menu Tab**: Pemfilteran menu makanan dan minuman secara instan berdasarkan kategori (Espresso Based, Manual Brew, Signature, dll).
- **Direct WhatsApp Ordering**: Tombol pesan langsung yang terintegrasi dengan WhatsApp Business. Mengirim pesan otomatis yang berisi detail menu spesifik yang ingin dipesan pengunjung.
- **PWA (Progressive Web App) Ready**:
  - Terintegrasi dengan [manifest.json](file:///home/adi/workspace/linikopi-kuningan/public/manifest.json) untuk ikon aplikasi, warna tema, dan konfigurasi tampilan.
  - Memiliki Service Worker ([sw.js](file:///home/adi/workspace/linikopi-kuningan/public/sw.js)) untuk mendukung caching aset dasar dan kemampuan akses luring (offline caching).
- **Firebase Analytics Integration**: Pemantauan interaksi pengunjung kedai kopi secara real-time untuk optimalisasi strategi pemasaran UMKM.
- **Embedded Interactive Maps**: Menampilkan peta lokasi presisi area Kuningan untuk memudahkan navigasi pengunjung langsung ke kafe.

---

## 🛠️ Teknologi yang Digunakan

- **Core**: HTML5, Vanilla CSS, Vanilla JavaScript (ES Modules)
- **Bundler & Dev Server**: [Vite](https://vite.dev) (Vite 8)
- **Database/Services**: Firebase SDK (App & Analytics)
- **Typography & Icons**: Google Fonts, FontAwesome 6.4.0 (via CDN)

---

## 📂 Struktur Direktori Proyek

```text
linikopi-kuningan/
├── .firebase/           # Firebase hosting cache (jangan dicommit)
├── .firebaserc          # Konfigurasi proyek Firebase
├── firebase.json        # Pengaturan hosting dan deploy Firebase
├── index.html           # Struktur halaman utama (SEO optimized)
├── package.json         # Dependensi proyek & naskah perintah npm
├── public/              # Aset statis publik (gambar menu, ikon, manifest, sw)
│   ├── manifest.json    # Konfigurasi PWA
│   └── sw.js            # Service Worker untuk PWA
└── src/                 # Kode sumber aplikasi
    ├── assets/          # File gambar lokal pendukung
    ├── counter.js       # Script demo default
    ├── main.js          # Logika interaktif & inisialisasi Firebase
    └── style.css        # Desain gaya visual, variabel tema, dan responsivitas
```

---

## 🚀 Cara Menjalankan Proyek Secara Lokal

Pastikan Anda telah memasang [Node.js](https://nodejs.org/) (versi 18+) di komputer Anda.

### 1. Kloning Repositori
```bash
git clone https://github.com/adimhsd/linikopi-kuningan.git
cd linikopi-kuningan
```

### 2. Pasang Dependensi
```bash
npm install
```

### 3. Jalankan Server Pengembangan (Local Dev)
```bash
npm run dev
```
Buka tautan lokal yang muncul (biasanya `http://localhost:5173`) di browser Anda.

### 4. Build untuk Produksi
Untuk melakukan kompilasi berkas akhir ke dalam folder `dist/` sebelum dideploy:
```bash
npm run build
```

### 5. Uji Coba Hasil Build secara Lokal
```bash
npm run preview
```

---

## 🌐 Deploy (Firebase Hosting)

Situs ini dideploy ke Firebase Hosting. Untuk merilis versi terbaru ke server produksi:

1. Pastikan Anda telah menginstal Firebase CLI secara global (`npm install -g firebase-tools`) dan sudah masuk log (`firebase login`).
2. Jalankan perintah deploy:
   ```bash
   npx firebase deploy
   ```

---

### 📝 Kontributor & Kredit

Dibuat dengan 🤎 oleh [adi-muhamad.my.id](https://adi-muhamad.my.id) untuk mendukung perkembangan UMKM di daerah Kabupaten Kuningan.

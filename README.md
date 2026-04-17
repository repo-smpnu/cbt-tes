# CBT Seleksi — SMP NU Assalafie Unggulan

Computer-Based Test (CBT) Web App untuk ujian seleksi masuk. Menggunakan desain modern dengan Glassmorphism, Material Design 3, dan responsif untuk semua perangkat.

## 🚀 Fitur

- ✅ **Login** — Input nama & sekolah
- ✅ **Ujian** — Timer, navigasi soal, sidebar question navigator
- ✅ **Anti-Cheating** — Deteksi tab switching, auto-submit setelah 3 pelanggaran
- ✅ **Scoring** — Server-side scoring (jawaban tidak dikirim ke client)
- ✅ **Hasil** — Tampilan skor animasi, proficiency level
- ✅ **Admin Dashboard** — Statistik, distribusi nilai, leaderboard, ranking
- ✅ **Pengaturan** — Durasi ujian bisa diubah admin
- ✅ **PWA** — Installable di mobile
- ✅ **Responsive** — Mobile-first design

## 📋 Setup

### 1. Google Sheets

1. Buat Google Spreadsheet baru
2. Buat 3 sheet dengan nama persis:
   - **Soal** — Header: `No | Soal | A | B | C | D | Jawaban`
   - **Hasil** — Header: `Timestamp | Nama | Sekolah | Skor | Durasi | JawabanBenar | TotalSoal`
   - **Pengaturan** — Header: `Key | Value`
3. Isi sheet **Pengaturan**:
   - Baris 2: `durasi` | `60`
   - Baris 3: `password` | `admin123`
4. Isi soal di sheet **Soal**. Kolom Jawaban berisi huruf: A, B, C, atau D

### 2. Google Apps Script

1. Di spreadsheet, buka **Extensions > Apps Script**
2. Hapus kode default, paste isi file `backend/Code.gs`
3. Simpan (Ctrl+S)
4. Klik **Deploy > New deployment**
5. Pilih type: **Web app**
6. Execute as: **Me**
7. Who has access: **Anyone**
8. Klik **Deploy** dan copy URL

### 3. Konfigurasi Frontend

Edit file `js/config.js`:
```javascript
API_URL: 'https://script.google.com/macros/s/XXXX/exec'
```
Ganti `XXXX` dengan URL dari langkah sebelumnya.

### 4. Deploy ke Vercel

```bash
npm i -g vercel
vercel --prod
```

Atau hubungkan repository GitHub ke Vercel untuk auto-deploy.

## 📁 Struktur Proyek

```
├── index.html          # Halaman login
├── exam.html           # Halaman ujian
├── result.html         # Halaman hasil
├── admin.html          # Dashboard admin
├── js/
│   ├── config.js       # Konfigurasi API & settings
│   ├── tailwind-config.js  # Shared Tailwind M3 colors
│   ├── app.js          # Logic login
│   ├── exam.js         # Engine ujian
│   ├── result.js       # Display hasil
│   └── admin.js        # Dashboard logic
├── backend/
│   └── Code.gs         # Google Apps Script
├── manifest.json       # PWA manifest
├── sw.js              # Service worker
└── vercel.json        # Vercel config
```

## 🔐 Keamanan

- Jawaban benar **TIDAK** dikirim ke client
- Scoring dihitung di server (Google Apps Script)
- Anti-cheating: tab switching detection
- Right-click & keyboard shortcut disabled saat ujian
- Admin dashboard dilindungi password

## 🎨 Design System

- **Framework**: Tailwind CSS CDN + Material Design 3
- **Fonts**: Manrope (headlines) + Inter (body)
- **Icons**: Google Material Symbols
- **Colors**: Green-based M3 palette (#1b5e20 primary)
- **Effects**: Glassmorphism, smooth transitions, micro-animations

## 📱 PWA

Aplikasi bisa di-install sebagai app di Android/iOS:
1. Buka website di Chrome mobile
2. Tap menu ⋮ > "Add to Home screen"
3. Aplikasi akan terinstall seperti native app

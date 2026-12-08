# Teacher Workspace — e-Rapor & Katrol Nilai

Aplikasi web manajemen penilaian guru berbasis **Google Apps Script (GAS)** + **Google Sheets** dengan dukungan **PWA** dan ekspor Excel resmi (`f_tp`, `Rapor Sisipan & Katrol`, `f_nilai`).

## Struktur File
- `Index.html` — Antarmuka Single Page Application (Tailwind CSS, Lucide Icons, `xlsx-js-style`).
- `Code.gs` — Backend Google Apps Script (autentikasi, CRUD Google Sheets, `setupDatabase()`).

## Cara Menjalankan
1. **Mode Preview Lokal**: Buka `Index.html` langsung di browser (`IS_PREVIEW = true` menggunakan data dummy & `localStorage`).
2. **Mode Google Apps Script**:
   - Buat Google Spreadsheet baru, buka **Extensions > Apps Script**.
   - Salin `Code.gs` dan `Index.html` ke editor Apps Script.
   - Ubah `const IS_PREVIEW = false;` di `Index.html`.
   - Jalankan fungsi `setupDatabase()` sekali, lalu **Deploy > New deployment > Web app**.

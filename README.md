# CAT CPNS Simulator — Tryout SKD & SKB Berbasis CAT BKN

Aplikasi web fullstack latihan soal CPNS berbasis simulasi **CAT BKN** untuk pelamar semua instansi pusat maupun daerah (**SKD: TWK, TIU, TKP**) ditambah modul **SKB Bidang TI / Pranata Komputer**.

## Fitur Utama
- **Multi-User & Role Access Control** (`node:sqlite` bawaan Node 24, password `scrypt` + salt, sesi HTTP-only cookie). Menu **Bank Soal** dikunci khusus **Admin** agar peserta hanya bisa melihat kunci jawaban & pembahasan setelah menyelesaikan ujian.
- **180 Soal HOTS Bawaan:**
  - **SKD Umum (105 Soal):** 35 TWK, 35 TIU, 35 TKP (bobot poin 1–5 asli CAT BKN).
  - **SKB Bidang TI (75 Soal):** Jaringan & Subnetting, Database & Pemrograman, Keamanan Informasi & UU PDP, Tata Kelola TI, SPBE & Satu Data.
- **Simulasi CAT BKN Autentik:** Countdown timer real-time, grid navigasi nomor soal (Hijau/Kuning/Abu), tombol ragu-ragu, shortcut keyboard (`A–E` & `←/→`), autosave ke database, evaluasi **Passing Grade resmi** (TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 166), serta pengacakan pintar prioritas soal baru.
- **Drilling Per Kategori & Error Log:** Latihan ulang khusus soal yang pernah dijawab salah / belum poin penuh.

## Akun Bawaan
- **Peserta Demo:** `demo@cat-cpns.id` / `cpns2026` *(untuk QA bareng temen, sarankan masing-masing daftar akun sendiri agar riwayat terpisah)*
- **Admin Bank Soal:** `admin@cat-cpns.id` / `admincpns2026`

## Menjalankan Secara Lokal
Pastikan **Node.js v24+** sudah terpasang:
```bash
npm install
npm run build
npm start
```
Lalu buka **`http://localhost:3001`** (atau klik 2× `mulai-cat.bat` di Windows).

## Deploy Online via GitHub (Render / Railway)
1. Push repository ini ke GitHub.
2. Buka **Render.com** → **New + → Blueprint** (otomatis membaca `render.yaml`) atau **Web Service → Runtime: Docker**, lalu pilih repo GitHub ini.
3. Atau deploy di **Railway.app** → **New Project → Deploy from GitHub repo** (otomatis mendeteksi `Dockerfile`), pasang Volume di `/app/data`, lalu set env:
   - `NODE_ENV=production`
   - `COOKIE_SECURE=true`
   - `DB_PATH=/app/data/cpns-cat.db`

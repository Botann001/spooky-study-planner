# Spooky Study Planner — Kiro spec (tasks)

Disusun 25 Nov 2026 dari `kiro-spec-draft.md` (24 Nov 2026; disetujui Botan 28 Nov 2026).
Kerjakan berurutan; jangan tambah fitur di luar MVP sebelum semua tugas di bawah
beres. Setiap tugas merujuk ke requirements di file yang sama.

- [ ] 1. Siapkan proyek React + Vite
  - [ ] 1.1 Buat proyek Vite (template React), pastikan `npm run dev` jalan
  - [ ] 1.2 Rapikan struktur folder: `src/components/`, `src/lib/`
  - [ ] 1.3 Siapkan CSS dasar mode gelap + palet spooky
  - _Requirements: 4.1, 4.2_

- [ ] 2. Model data + penyimpanan lokal
  - [ ] 2.1 Buat tipe/objek tugas (id, course, title, deadline, weight, done)
  - [ ] 2.2 Load daftar tugas dari `localStorage` saat app dibuka
  - [ ] 2.3 Simpan ke `localStorage` setiap kali daftar berubah
  - _Requirements: 5.1, 5.2, 5.3_

- [ ] 3. CRUD tugas
  - [ ] 3.1 Form tambah tugas (MK, judul, deadline, bobot/SKS)
  - [ ] 3.2 Edit tugas yang sudah ada
  - [ ] 3.3 Hapus tugas (dengan konfirmasi sederhana)
  - [ ] 3.4 Tandai tugas selesai / batalkan selesai
  - _Requirements: 1.1, 1.2, 1.3, 1.4_

- [ ] 4. Dashboard deadline
  - [ ] 4.1 Urutkan tugas dari deadline terdekat (belum selesai dulu)
  - [ ] 4.2 Tampilkan countdown "X hari lagi" per tugas
  - [ ] 4.3 Label overdue / due hari ini / due minggu ini
  - _Requirements: 2.1, 2.2, 2.3, 2.4_

- [ ] 5. Progress per mata kuliah
  - [ ] 5.1 Kelompokkan tugas per MK, hitung % selesai
  - [ ] 5.2 Tampilkan bar progress + % per MK
  - [ ] 5.3 Tampilkan statistik ringkas (total, selesai, overdue)
  - [ ] 5.4 State kosong saat belum ada tugas
  - _Requirements: 3.1, 3.2, 3.3_

- [ ] 6. Tema spooky + responsif
  - [ ] 6.1 Elemen visual labu/hantu + animasi halus
  - [ ] 6.2 Cek keterbacaan teks di atas tema gelap
  - [ ] 6.3 Cek layout di lebar HP dan laptop
  - _Requirements: 4.1, 4.2, 4.3_

- [ ] 7. Build, deploy, demo
  - [ ] 7.1 `npm run build` bersih tanpa error; deploy ke Cloudflare Workers
        atau GitHub Pages
  - [ ] 7.2 Uji alur end-to-end di hasil deploy (tambah → refresh → tetap ada)
  - [ ] 7.3 Rekam video demo < 3 menit (YouTube, publik) untuk submit Devpost
  - [ ] 7.4 Tulis deskripsi Devpost + submit sebelum 5 Des 2026 06:00 WITA
  - _Requirements: 2.1, 5.1_

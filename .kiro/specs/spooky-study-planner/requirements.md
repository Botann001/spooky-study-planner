# Spooky Study Planner — Kiro spec (requirements)

Disusun 25 Nov 2026 dari `kiro-spec-draft.md` (24 Nov 2026; disetujui Botan 28 Nov 2026).
Tujuan: file siap tempel ke `/.kiro/specs/spooky-study-planner/` begitu repo publik
dibuat. Keputusan default: scope MVP sesuai draf, stack React, solo, tanpa
Best Student Project dulu (bisa ditambah belakangan).

## Introduction

Web app perencana belajar bertema spooky (Kiroween 2026, kategori Costume Contest):
mahasiswa mencatat tugas per mata kuliah, melihat deadline terurut + countdown,
dan progress per mata kuliah. Data lokal (localStorage), tanpa login, tanpa backend.

## Requirements

### Requirement 1 — CRUD tugas

**User Story:** Sebagai mahasiswa, saya ingin menambah, mengedit, dan menghapus
tugas kuliah, agar semua deadline saya tercatat di satu tempat.

#### Acceptance Criteria

1. WHEN saya mengisi mata kuliah, judul, dan deadline lalu menyimpan, THEN tugas
   baru muncul di daftar.
2. WHEN saya mengedit tugas yang sudah ada, THEN perubahan tersimpan dan
   langsung terlihat di daftar.
3. WHEN saya menghapus tugas, THEN tugas hilang dari daftar dan tidak muncul
   lagi setelah refresh.
4. WHEN saya menandai tugas selesai, THEN tugas tercatat selesai dan progress
   mata kuliahnya naik.

### Requirement 2 — Dashboard deadline

**User Story:** Sebagai mahasiswa, saya ingin melihat deadline yang paling dekat
lebih dulu, agar saya tahu tugas mana yang harus dikerjakan sekarang.

#### Acceptance Criteria

1. WHEN saya membuka dashboard, THEN tugas terurut dari deadline terdekat.
2. WHEN sebuah tugas punya deadline, THEN tampil countdown "X hari lagi".
3. WHEN deadline sudah lewat, THEN tugas berlabel overdue.
4. WHEN deadline hari ini, THEN tugas berlabel due hari ini; WHEN dalam 7 hari,
   THEN berlabel due minggu ini.

### Requirement 3 — Progress per mata kuliah

**User Story:** Sebagai mahasiswa, saya ingin melihat progress tiap mata kuliah,
agar saya tahu MK mana yang paling banyak tugas belum selesai.

#### Acceptance Criteria

1. WHEN saya membuka dashboard, THEN setiap mata kuliah menampilkan bar progress
   dan % tugas selesai.
2. WHEN semua tugas sebuah MK selesai, THEN progress MK itu 100%.
3. WHEN tidak ada tugas sama sekali, THEN dashboard menampilkan state kosong
   yang jelas, bukan halaman blank.

### Requirement 4 — Tema spooky

**User Story:** Sebagai peserta Costume Contest, saya ingin seluruh tampilan
bertema spooky, agar tema menjadi inti produk, bukan tempelan.

#### Acceptance Criteria

1. WHEN saya membuka app, THEN tampilan memakai mode gelap dengan elemen
   labu/hantu dan animasi halus.
2. WHEN saya memakai app di layar HP maupun laptop, THEN layout tetap rapi
   (responsif).
3. WHEN saya memakai app, THEN tema tidak mengganggu keterbacaan teks tugas
   dan deadline.

### Requirement 5 — Data lokal

**User Story:** Sebagai mahasiswa, saya ingin data tugas saya tersimpan di
browser, agar tetap ada setelah refresh tanpa perlu login.

#### Acceptance Criteria

1. WHEN saya menambah tugas lalu me-refresh halaman, THEN tugas masih ada.
2. WHEN saya membuka app di browser yang sama, THEN semua tugas dan progress
   tampil seperti sebelumnya.
3. WHEN localStorage kosong (pertama kali buka), THEN app menampilkan contoh
   tugas atau panduan singkat, bukan error.

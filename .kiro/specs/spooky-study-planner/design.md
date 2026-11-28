# Spooky Study Planner — Kiro spec (design)

Disusun 25 Nov 2026 dari `kiro-spec-draft.md` (24 Nov 2026; disetujui Botan 28 Nov 2026).
Stack default: React + Vite (portfolio React Botan sudah jalan di Cloudflare
Workers). Alternatif kalau Botan memilih lain: HTML/CSS/JS murni.

## Overview

Single-page web app, tanpa backend. Semua state tugas hidup di React dan
disimpan ke `localStorage` setiap kali berubah; saat load, state dibaca kembali
dari `localStorage`. Tidak ada login, tidak ada server, tidak ada database.

## Architecture

- **React + Vite** — build tool Vite, komponen fungsional + hooks.
- **State** — satu daftar tugas di state atas (`App`); komponen anak hanya
  menerima props dan callback. Tidak perlu state manager eksternal untuk MVP.
- **Persistence** — `localStorage` key `spooky-study-planner:v1`, berisi array
  tugas (JSON). Simpan di `useEffect` setiap kali daftar berubah.
- **Styling** — CSS murni (tanpa framework berat): mode gelap, palet
  ungu/oranye labu, font yang mudah dibaca; animasi halus secukupnya
  (hantu melayang, labu berkedip) — tidak mengganggu keterbacaan.
- **Deploy** — build statis (`npm run build` → `dist/`), bisa di-host di
  Cloudflare Workers / GitHub Pages seperti portfolio Botan.

## Components

| Komponen | Tanggung jawab |
| --- | --- |
| `App` | State tugas, load/save localStorage, layout utama |
| `TaskForm` | Tambah + edit tugas (MK, judul, deadline, bobot/SKS) |
| `TaskList` | Daftar tugas terurut deadline terdekat + label overdue / hari ini / minggu ini |
| `Countdown` | Hitung "X hari lagi" dari deadline |
| `CourseProgress` | Bar + % selesai per mata kuliah |
| `Stats` | Ringkasan: total tugas, selesai, overdue |
| `SpookyDecor` | Elemen tema (hantu, labu) — murni visual, tanpa logika |

## Data model

Tugas (satu objek per tugas):

```json
{
  "id": "string unik",
  "course": "Sistem Informasi",
  "title": "Tugas basis data",
  "deadline": "2026-12-03",
  "weight": 3,
  "done": false,
  "createdAt": "2026-11-25T00:00:00Z"
}
```

- `deadline` disimpan sebagai tanggal `YYYY-MM-DD`.
- `weight` = bobot/SKS, opsional, dipakai untuk urutan dan statistik.
- `done` = penanda selesai; progress MK = tugas selesai / total tugas MK itu.

## Logika penting

- **Urutan dashboard:** tugas belum selesai dulu, terurut deadline terdekat;
  tugas selesai di bawah, juga terurut deadline.
- **Label deadline:** overdue (lewat), due hari ini, due minggu ini (≤ 7 hari),
  selebihnya tampil tanggal + countdown.
- **Progress MK:** dikelompokkan dari daftar tugas; MK tanpa tugas tidak tampil.

## Testing

- **Manual (utama):** tambah → refresh → tugas tetap ada; edit → berubah;
  hapus → hilang; tandai selesai → progress naik; deadline kemarin → label
  overdue; buka di layar HP (DevTools mobile) → layout rapi.
- **Unit (kalau sempat):** fungsi hitung countdown dan label deadline diuji
  dengan tanggal tetap (kemarin, hari ini, 3 hari lagi, 10 hari lagi).

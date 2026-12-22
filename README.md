# Eileen's Butterfly

Tutorial merakit *flapping butterfly hair clip* (Bahasa Indonesia), dibuat sebagai hadiah ulang tahun.
Isinya diambil dari PDF “Hi Eileen, Happy Birthdayyy” yang sudah diperiksa ulang secara teknis.

Seluruh tutorial ada di satu halaman yang dibaca dari atas ke bawah:
pembuka → komponen → rangkaian → program → kode → sayap → tes → penutup.

Stack: Next.js 16 (App Router) + TypeScript + Tailwind CSS v4. Halamannya statis penuh: tanpa backend,
database, maupun login.

## Menjalankan secara lokal

```bash
npm install
```

```bash
npm run dev      # http://localhost:3000
```

```bash
npm run build    # build produksi (sekaligus cek TypeScript)
```

## Deploy ke Vercel

1. Push folder ini ke repository GitHub.
2. Di Vercel: **Add New → Project**, lalu import repository-nya. Framework terdeteksi otomatis sebagai Next.js.
3. Klik **Deploy**. Tidak perlu environment variable atau konfigurasi tambahan.

## Di mana isi pentingnya?

| Yang mau diubah | File |
| --- | --- |
| **Program MicroPython** (satu-satunya sumber kode) | `content/main.py` |
| Teks setiap bagian | `components/chapters/*.tsx` |
| Diagram rangkaian & tabel kabel (push button / touch sensor) | `components/WiringDiagram.tsx` |
| Ucapan ulang tahun penutup | `components/chapters/Finale.tsx` |
| Warna & font | `app/globals.css`, `app/layout.tsx` |
| Gambar dari PDF | `public/images/` |

`scripts/sync-code.mjs` berjalan otomatis sebelum `dev`/`build`. Script ini menyalin `content/main.py` ke
`lib/generated-code.ts` (kode yang tampil di website) dan `public/main.py` (unduhan), jadi kode yang
ditampilkan, disalin, dan diunduh selalu sama persis.

## Push button atau touch sensor

Program mendukung keduanya lewat satu pengaturan di `content/main.py`:

```python
INPUT_TYPE = "button"   # atau "touch"
```

- `button`: GP1 memakai pull-up internal, aktif saat bernilai 0 (tombol menyambung GP1 ke GND).
- `touch`: GP1 memakai pull-down internal, aktif saat bernilai 1. Pin VCC sensor ke 3V3 Pico, GND ke GND,
  I/O ke GP1.

## Status pemeriksaan

- `content/main.py` sudah dikompilasi dengan `mpy-cross` (MicroPython v1.29) dan disimulasikan dengan modul
  `machine` tiruan untuk kedua mode (debounce, toggle, rentang denyut 1300–1700 µs, input yang aktif saat
  menyala diabaikan, servo dilepas saat Stop).
- Belum ada bagian yang diuji dengan komponen fisik.

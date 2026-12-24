# LAPORAN SELESAI* (`TENGGAT80K`)

![LAPORAN SELESAI*](public/assets/Logo%20splashScreen.png)

> **Dua kebijakan raksasa, satu meja, satu stempel.**  
> Komik interaktif satir 8 adegan dengan 4 ending berbeda, arsip rahasia, dan penyimpanan lokal (*local-first*).

**Live Demo:** https://tenggat80k.vercel.app

## Tentang Gim

Sebagai **Kiano**, staf baru di Kementerian Percepatan Segala Sesuatu, kamu diberi satu tugas mustahil: memastikan angka **80.000** terlihat rampung tepat waktu — dari peresmian **KOPDESAJA** hingga kebun sawit milik **BUMAG**. Setiap tanda tangan punya harga: apakah kamu mengejar laporan hijau, atau kenyataan di lapangan?

*Tokoh dan lembaga bersifat fiktif. Situasinya terinspirasi pemberitaan nyata.*

## Fitur Utama

- **8 Adegan Interaktif** dengan pilihan keputusan yang memengaruhi 3 indikator: **Laporan**, **Lapangan**, dan **Warga**.
- **4 Ending Berbeda** lengkap dengan **Daftar Koleksi Ending** interaktif (klik ending yang sudah terpecahkan untuk melihat kembali ilustrasi dan **Rekap Keputusan**-nya).
- **Layar Loading Hasil Akhir** di akhir Adegan 8 sebelum membuka ending.
- **Catatan Tersembunyi (`ARSIP-01` – `ARSIP-05`)** & **Teaser V2**.
- **Trailer V1 (`trailer_v1.mp4`)** terintegrasi di halaman depan (audio BGM otomatis jeda saat trailer diputar).
- **Local-First Save System (`SaveManager`)** — 100% disimpan di browser pengguna (`localStorage`) dengan backup otomatis, migrasi skema berversi (`saveVersion: 1`), serta fitur **Export / Import Save (JSON)**.
- **Kebijakan Privasi In-App** sesuai UU PDP No. 27/2022.
- **Fallback Mode Teks** otomatis bila konteks `WebGL` tidak tersedia di perangkat pengguna.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Untuk build produksi:

```bash
npm run build
npm run preview
```

## Menjalankan Pengujian

```bash
node --test tests/saveSystem.test.mjs
```

## Kredit

**By TheMaestro@Atenn** — Solo Developer.

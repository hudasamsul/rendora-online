# 0001: Arsitektur awal

- Tanggal: 2026-12-28
- Status: diusulkan, menunggu persetujuan pemilik proyek

## Konteks

Rendora membuat video lirik dari template. Proyek contoh `album-kenangan` membuktikan alurnya: skema JSON,
editor, dan render MP4 60 fps di satu komputer. Rendora perlu melayani banyak orang, tetapi dikerjakan satu pengembang.

## Keputusan

1. React, TypeScript, Vite, dan Tailwind untuk halaman. Remotion untuk animasi dan render.
2. Server Express dalam repositori yang sama. Render dijalankan proses terpisah.
3. PostgreSQL menyimpan data sekaligus antrean render.
4. Berkas pengguna di penyimpanan objek, bukan di disk server.

## Alternatif

- **Next.js**: editor tidak membutuhkan render di server, dan render video tidak cocok di fungsi serverless biasa.
- **Redis dengan BullMQ**: cepat dan matang, tetapi menambah satu layanan yang harus dirawat. Pilih ini kalau antrean di PostgreSQL menjadi hambatan.
- **Remotion Lambda sejak awal**: cepat, tetapi biayanya mengikuti pemakaian dan perlu akun AWS.

## Akibat

- Kapasitas render dibatasi jumlah worker sampai ada jalur Lambda.
- Kode `album-kenangan` hanya acuan. Bagian yang diambil ditulis ulang ke TypeScript.

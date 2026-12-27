# Panduan pengembangan Rendora Online

Acuan kerja untuk proyek ini. Kalau isinya tidak lagi sesuai kenyataan, ubah dokumennya di pull request yang sama.

## Dasar proyek

| Hal | Isi | Status |
| --- | --- | --- |
| Produk | Layanan web untuk membuat video lirik dari template: pilih template, masukkan foto, bayar lewat QRIS, lalu render setelah disetujui admin | Diputuskan |
| Stack berjalan | React 19, TypeScript 7, Vite 8, Tailwind CSS 4, Remotion 4.0.551 | Diputuskan |
| Stack server | Node.js dan Express, PostgreSQL, penyimpanan objek yang cocok dengan S3 | Usulan |
| Pengguna awal | Kreator konten di Indonesia, sampai 500 pengguna aktif per bulan | **Asumsi** |
| Tim | Satu pengembang, dibantu asisten AI | **Asumsi** |
| Metodologi | Kanban dengan siklus mingguan | **Asumsi** |
| Waktu | MVP 9 minggu | **Asumsi** |
| Kepatuhan | UU PDP, hak cipta lagu dan foto, lisensi Remotion | Diputuskan |

Baris bertanda **Asumsi** perlu dipastikan pemilik produk. Yang paling mengubah isi panduan ini adalah jumlah tim dan jumlah pengguna.

## 1. Arsitektur dan pendekatan kerja

```text
Browser (React, Remotion Player)
   |  /api/v1
   v
API (Express) ----> PostgreSQL (akun, proyek, antrean render)
   |                     ^
   | URL unggah          | ambil pekerjaan
   v                     |
Penyimpanan objek <--- Worker render (Remotion, Chrome, FFmpeg)
```

Prinsip teknis:

1. **Satu komponen untuk pratinjau dan hasil.** Template yang diputar di browser adalah template yang dirender. Tidak ada versi kedua.
2. **Template adalah data dan komponen.** Skema menentukan isian, editor dibentuk dari skema. Menambah template tidak mengubah editor.
3. **Isian diperiksa di server** memakai aturan yang sama dengan browser.
4. **Render terpisah dari API**, karena satu render memakai seluruh prosesor selama beberapa menit.
5. **Gerak dihitung dari detik, bukan nomor frame**, dan nilai acak memakai `random()` dari Remotion. Hasil tiap render harus sama.

| Pilihan | Yang didapat | Yang dikorbankan |
| --- | --- | --- |
| Satu repositori, satu aplikasi server | Mudah dijalankan satu orang | Bagian-bagiannya tidak bisa dirilis terpisah |
| Antrean render di PostgreSQL | Tidak perlu mengurus Redis | Perlu diganti kalau antreannya sangat padat |
| Worker render sendiri | Biaya tetap dan mudah ditebak | Antre saat ramai. Remotion Lambda menjadi jalan keluarnya |
| Remotion | Animasi ditulis dengan React | Render lebih lambat daripada FFmpeg murni, dan ada syarat lisensi |

Ukuran nyata: video 29 detik, 1080x1920, 60 fps butuh sekitar 3 sampai 4 menit di laptop i3-1115G4.
Satu worker sekelas itu menyelesaikan sekitar 15 video per jam. Ukur ulang di server sebelum menentukan harga per video.

Keputusan besar dicatat di [docs/keputusan](keputusan/).

## 2. Tahapan

| Tahap | Tujuan | Aktivitas inti | Artefak wajib | Syarat lulus |
| --- | --- | --- | --- | --- |
| Discovery dan kebutuhan | Tahu siapa penggunanya dan apa yang mereka bayar | Wawancara 5 calon pengguna, pilih 3 template awal, periksa lisensi Remotion dan aturan hak cipta | Daftar cerita pengguna berprioritas, daftar asumsi | Tiap fitur MVP punya kriteria penerimaan. Tidak ada asumsi yang masih bisa membatalkan MVP |
| Desain sistem dan UI | Bentuk data dan alur layar jelas sebelum ditulis | Skema database, kontrak API, sketsa layar ponsel dan desktop | Catatan keputusan, skema data, sketsa layar | Alur dari pilih template sampai unduh bisa diperagakan. Kontrak API tidak punya bagian kosong |
| Pengembangan | Fitur jadi dalam potongan kecil | Satu cabang per pekerjaan, tes untuk logika, tinjau sendiri lalu pull request | Kode, tes, dokumentasi yang berubah | Definition of Done terpenuhi dan CI hijau |
| QA, keamanan, performa | Tidak ada kejutan saat dipakai orang | Uji alur utama, uji unggahan berbahaya, ukur waktu render, uji ponsel 375px | Hasil uji, daftar bug | Tidak ada bug kritis atau tinggi. Semua gerbang di bagian 5 lulus |
| Rilis dan deployment | Rilis berulang tanpa takut | Pasang ke staging, uji asap, pasang ke produksi, siapkan jalan mundur | Catatan rilis, langkah mundur | Uji asap lulus. Versi sebelumnya bisa dipasang lagi dalam 15 menit |
| Pemantauan dan iterasi | Masalah diketahui sebelum pengguna mengeluh | Pantau galat, antrean, dan biaya. Tinjau metrik tiap minggu | Dasbor, catatan insiden | Alarm sudah diuji. Tiap insiden berat punya tindak lanjut |

### Definition of Done

- [ ] Kriteria penerimaan terpenuhi dan dicoba langsung di browser
- [ ] `npm run check` lulus
- [ ] Logika baru punya tes, bug yang diperbaiki punya tes yang dulu gagal
- [ ] Keadaan kosong, memuat, dan gagal punya tampilan
- [ ] Bisa dipakai dengan keyboard dan di layar 375px
- [ ] Tidak ada rahasia, data pribadi, lagu, atau video di repositori
- [ ] Dokumentasi yang terdampak ikut diubah

Tambahan untuk template video:

- [ ] Dirender sampai menjadi MP4, bukan hanya dilihat di pratinjau
- [ ] Hasilnya 60 fps dan durasinya sesuai skema
- [ ] Foto tidak menutupi lirik
- [ ] Tetap benar tanpa foto, serta dengan foto tegak, mendatar, dan sangat besar

### Insiden

| Tingkat | Contoh | Mulai ditangani |
| --- | --- | --- |
| Kritis | Data bocor, pembayaran salah, layanan mati | Segera, layanan boleh ditutup sementara |
| Tinggi | Render gagal untuk semua orang | Kurang dari 4 jam |
| Sedang | Satu template rusak | Hari kerja berikutnya |
| Rendah | Salah ketik, tampilan kurang rapi | Masuk antrean biasa |

Urutannya: hentikan dampaknya, pulihkan ke versi terakhir yang sehat, beri tahu pengguna yang terdampak, lalu tulis penyebab dan pencegahannya.

## 3. Tim dan RACI

R mengerjakan, A penanggung jawab akhir, C dimintai pendapat, I diberi tahu.

| Kegiatan | PM | Architect | Frontend | Backend | QA | DevOps |
| --- | --- | --- | --- | --- | --- | --- |
| Prioritas dan kebutuhan | A/R | C | C | C | C | I |
| Arsitektur dan keputusan teknis | I | A/R | C | C | I | C |
| Editor dan template video | C | C | A/R | C | C | I |
| API, database, antrean | I | C | C | A/R | C | C |
| Uji dan izin rilis | C | I | R | R | A/R | I |
| CI/CD, server, cadangan data | I | C | I | C | I | A/R |
| Penanganan insiden | I | C | R | R | C | A/R |

Selama tim masih satu orang, semua A dipegang pemilik proyek. Asisten AI hanya memegang R:
boleh menulis dan menguji, tetapi keputusan, penggabungan ke `main`, dan rilis tetap di tangan pemilik.
Saat menambah orang, lepaskan QA lebih dulu, lalu backend.

## 4. Standar engineering

### Git

- `main` selalu bisa dirilis. Pekerjaan dibuat di cabang pendek, paling lama 3 hari.
- Nama cabang: `fitur/slot-foto`, `perbaikan/lirik-terpotong`, `rapikan/skema-template`.
- Pesan commit: `fitur: tambah slot foto pada template Natal`. Awalannya `fitur`, `perbaikan`, `rapikan`, `docs`, `tes`, atau `build`.
- Digabung dengan squash. Rilis ditandai `v0.1.0` mengikuti SemVer.

### Code review

- Satu pull request untuk satu tujuan, usahakan di bawah 400 baris.
- Urutan memeriksa: benar, aman, mudah dipahami, baru gaya penulisan.
- Kalau bekerja sendiri, baca ulang diff-nya di GitHub, bukan di editor, sebelum menggabungkan.

### Kode

- TypeScript ketat. `any` dan `@ts-ignore` hanya dengan alasan tertulis.
- Semua paket Remotion berversi sama persis dan diperbarui bersamaan.
- Tailwind untuk tampilan. Gaya sebaris hanya untuk nilai yang berubah tiap frame.
- Nama fungsi dan variabel memakai bahasa Inggris, teks untuk pengguna memakai bahasa Indonesia.
- Komentar menjelaskan alasan, bukan mengulang kodenya.

### API

- Alamat berawalan `/api/v1`. Menambah isian boleh, menghapus atau mengubah arti isian perlu `/api/v2`.
- Versi lama tetap hidup paling sedikit 90 hari setelah penggantinya rilis.
- Bentuk galat selalu sama: `{ "error": { "code": "FILE_TOO_LARGE", "message": "Foto paling besar 10 MB." } }`

### Rahasia dan data

- Rahasia hanya di `.env` (lokal) dan di pengaturan rahasia GitHub atau server. `.env.example` memuat namanya tanpa isi.
- **Variabel berawalan `VITE_` ikut terkirim ke browser dan bisa dibaca siapa pun.** Jangan dipakai untuk rahasia.
- Rahasia yang pernah masuk Git dianggap bocor: ganti dulu, baru bersihkan riwayatnya.
- Jenis berkas unggahan diperiksa dari isinya, bukan dari namanya. Nama berkas dibuat server.
- Foto dan lagu pengguna bersifat pribadi, diakses lewat URL berbatas waktu, dan bisa dihapus pemiliknya.

### Dokumentasi

- `README.md`: cara menjalankan. `docs/keputusan/`: keputusan dan alasannya. `CLAUDE.md`: aturan ringkas untuk asisten AI.

## 5. Risiko dan quality gates

| Risiko | Jenis | Peluang | Dampak | Mitigasi |
| --- | --- | --- | --- | --- |
| Antrean render menumpuk | Teknis | Tinggi | Tinggi | Batasi 1 render per pengguna, tampilkan urutan antrean, tambah worker, siapkan jalur Remotion Lambda |
| Pratinjau berbeda dengan MP4 | Teknis | Sedang | Tinggi | Komponen yang sama, huruf dipasang dari paket, render uji untuk tiap template |
| Pembaca lirik hanya jalan di Windows | Teknis | Pasti | Sedang | Tidak masuk MVP. Uji penggantinya di Linux pada fase 2 |
| Lagu dipakai tanpa izin | Hukum | Tinggi | Tinggi | Pernyataan izin saat mengunggah, berkas tidak dibagikan ke umum, jalur laporan dan penghapusan |
| Lisensi Remotion tidak sesuai | Hukum | Sedang | Tinggi | Periksa https://remotion.dev/license sebelum menerima pembayaran dan setiap tim bertambah |
| Pembayaran tercatat ganda, atau lunas tetapi video gagal | Bisnis | Sedang | Tinggi | Ikuti aturan di `docs/keputusan/0003-bayar-per-video.md` dan `0004-qris-dan-persetujuan-admin.md`. Daftar ke penyedia pembayaran sejak minggu 5, karena pemeriksaan usahanya butuh waktu |
| Berkas unggahan berbahaya | Keamanan | Sedang | Tinggi | Periksa isi dan ukuran, jalankan worker tanpa akses ke rahasia API |
| Data pribadi bocor | Keamanan | Rendah | Tinggi | Simpan seperlunya, uji bahwa pengguna A tidak bisa membuka milik B, siapkan prosedur pemberitahuan UU PDP |
| Lingkup melebar | Jadwal | Tinggi | Tinggi | Hanya daftar MVP di bagian 6. Ide baru masuk fase lanjutan |
| Bergantung pada satu orang | Jadwal | Tinggi | Tinggi | Catat keputusan, otomatiskan rilis, cadangkan repositori dan database |

| Gerbang | Yang diperiksa | Penegakan |
| --- | --- | --- |
| Sebelum digabung | Tipe, lint, build, versi Remotion, celah paket, berkas terlarang | **Aktif** lewat `npm run check` dan CI |
| Sebelum digabung | Tes logika di `tests/` | **Aktif** lewat `npm test`, bagian dari `npm run check` |
| Sebelum rilis | Render uji tiap template, uji asap di staging | Dipasang bersama server render |
| Sebelum rilis | Akses antarpengguna, unggahan berbahaya | Dipasang bersama login |
| Setelah rilis | Render gagal di bawah 2%, galat API di bawah 1% | Dipasang bersama pemantauan |

### Alur CI/CD

```text
Cabang -> Pull request -> CI (berkas, lint, tipe, build, versi Remotion, audit)
       -> Tinjau -> Gabung ke main
       -> [nanti] Pasang ke staging -> uji asap + render uji
       -> [nanti] Persetujuan pemilik -> Produksi -> pantau 30 menit
```

## 6. MVP dan fase lanjutan

| Minggu | Hasil |
| --- | --- |
| 1 | Landing page dengan contoh yang bisa dicoba, pemutar Remotion, template lirik pertama |
| 2 | Halaman draf: slot foto dan pratinjau |
| 3 | Tiga template siap pakai |
| 4 | API, unggah berkas, render MP4 di server |
| 5 | Login, peran pengguna dan admin, database, dashboard pengguna |
| 6 | Antrean render, batas render per akun, dashboard admin, penghapusan data |
| 7 | Pembayaran QRIS, chat verifikasi, persetujuan admin, riwayat pesanan, pengembalian uang |
| 8 | Staging, pemantauan, uji keamanan dan pembayaran |
| 9 | Uji gratis oleh 10 pengguna, perbaikan, aktifkan pembayaran, rilis |

| Prioritas | Fitur |
| --- | --- |
| MVP wajib | Tiga template lirik, draf dengan pratinjau, unggah foto, pembayaran QRIS, chat dan persetujuan admin, render dan unduh MP4, akun, dashboard pengguna, dashboard admin, hapus data |
| MVP kalau sempat | Salin proyek, pilihan warna |
| Fase 2 | Lirik otomatis dari lagu, ukuran 4:5 dan 16:9, lebih banyak template |
| Fase 3 | Render massal, 4K, template buatan kreator, tim |

| Metrik | Target 30 hari setelah rilis |
| --- | --- |
| Pengguna baru yang berhasil mengunduh satu video | 40% |
| Waktu dari mendaftar sampai video pertama | Di bawah 15 menit, tidak termasuk antre |
| Render berhasil | 98% |
| Pengguna yang membuat video kedua dalam 7 hari | 25% |

Target ini tebakan awal. Ganti dengan angka nyata setelah uji 10 pengguna di minggu 9.

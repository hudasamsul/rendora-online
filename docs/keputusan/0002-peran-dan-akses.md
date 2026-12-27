# 0002: Peran dan hak akses

- Tanggal: 2026-12-28
- Status: diputuskan pemilik proyek untuk pembagian perannya, rincian tabel masih usulan

## Konteks

Template hanya bisa dipakai setelah masuk akun. Pengguna biasa mendapat dashboard sendiri dengan akses terbatas,
sedangkan admin mengelola semuanya.

## Keputusan

Dua peran: `user` dan `admin`. Semua akun baru adalah `user`. Admin pertama dibuat lewat perintah di server,
bukan lewat halaman pendaftaran, dan tidak ada isian peran di formulir mana pun yang bisa dikirim pengguna.

| Tindakan | Pengunjung | Pengguna | Admin |
| --- | --- | --- | --- |
| Melihat landing page dan mencoba contoh | Ya | Ya | Ya |
| Memakai template dan menyimpan proyek | Tidak | Milik sendiri | Ya |
| Merender dan mengunduh video | Tidak | Milik sendiri, setelah pembayarannya disetujui admin | Ya |
| Mengubah atau menghapus akun | Tidak | Milik sendiri | Semua akun |
| Menambah, menerbitkan, menyembunyikan template | Tidak | Tidak | Ya |
| Membaca dan mengirim chat pesanan | Tidak | Milik sendiri | Semua pesanan |
| Menyetujui atau menolak pembayaran | Tidak | Tidak | Ya |
| Mengatur harga, melihat pembayaran, menonaktifkan pengguna | Tidak | Tidak | Ya |
| Melihat antrean dan kegagalan render | Tidak | Milik sendiri | Semua |
| Membuka lagu dan foto pengguna | Tidak | Milik sendiri | Hanya untuk laporan pelanggaran, dan tercatat |

| Alamat | Untuk |
| --- | --- |
| `/`, `/masuk`, `/daftar` | Semua orang |
| `/dashboard` | Pengguna yang sudah masuk |
| `/admin` | Admin |

## Akibat

- **Izin diperiksa di server pada setiap permintaan.** Menyembunyikan menu di halaman bukan pengamanan.
- Permintaan pada milik orang lain dijawab 404, supaya keberadaannya tidak terbaca.
- Tiap alamat API punya tes: tanpa akun, pengguna lain, dan pengguna biasa di alamat admin.
- Tindakan admin yang mengubah data orang lain dicatat: siapa, apa, dan kapan.

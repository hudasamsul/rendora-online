# 0004: Bayar lewat QRIS, admin menyetujui sebelum render

- Tanggal: 2026-12-28
- Status: alur dan isian pengguna diputuskan pemilik proyek, aturan di bawahnya masih usulan
- Mengganti cara konfirmasi pembayaran di [0003](0003-bayar-per-video.md)

## Keputusan

Pengguna hanya memasukkan foto. Lirik, waktu, dan warna adalah bagian template dan disiapkan admin.

1. Pengguna membuat akun dan memilih template.
2. Pengguna memasukkan foto dan menyimpannya sebagai draf.
3. Pengguna membayar lewat QRIS.
4. Pengguna mengajukan verifikasi lewat chat di dalam aplikasi.
5. Admin memeriksa pembayaran, lalu menyetujui atau menolak.
6. Setelah disetujui, tombol Render di draf itu aktif tanpa langkah lain dari admin.

| Status | Artinya | Tombol Render | Berikutnya |
| --- | --- | --- | --- |
| `draft` | Foto masih bisa diganti | Terkunci | `awaiting_review` |
| `awaiting_review` | Pengguna sudah membayar dan mengajukan verifikasi | Terkunci | `approved`, `rejected` |
| `rejected` | Pembayaran tidak ditemukan atau jumlahnya salah, dengan alasan dari admin | Terkunci | `awaiting_review` |
| `approved` | Pembayaran cocok | Aktif | `rendering` |
| `rendering` | Masuk antrean atau sedang dirender | Terkunci | `done`, `approved` kalau gagal |
| `done` | Video bisa diunduh | Diganti tombol Unduh | |

Chat ada di dalam aplikasi, bukan WhatsApp (diputuskan pemilik proyek). Tiap pesanan punya satu percakapan, jadi admin
membaca pesan, draf, dan status pembayarannya di satu halaman.

Aturan status ada di `src/orders/orders.ts` dan dites di `tests/orders.test.ts`. Halaman `/dashboard` dan `/admin` sudah
bisa dicoba, tetapi datanya masih contoh di memori browser (`src/orders/store.ts`) dan belum ada pemeriksaan akun.

## Usulan aturan

- Server menolak render selain dari status `approved`. Tombol yang terkunci di browser bukan pengamanan.
- Admin mencocokkan dengan mutasi rekening QRIS, bukan dengan tangkapan layar, karena gambar mudah dipalsukan.
- Satu transaksi QRIS hanya bisa dipakai untuk satu pesanan. Nomor rujukannya disimpan dan harus unik.
- Foto dikunci sejak pesanan diajukan, supaya yang dirender sama dengan yang diperiksa.
- Setiap persetujuan dan penolakan dicatat: admin mana, kapan, dan alasannya.
- Menekan Render dua kali tidak membuat dua video.
- Percakapan hanya bisa dibuka pemilik pesanan dan admin. Server memeriksanya pada setiap permintaan.
- Persetujuan hanya lewat tombol admin. Isi pesan tidak pernah mengubah status pesanan.
- Pesan ditampilkan sebagai teks biasa, dengan batas panjang dan batas jumlah kiriman per menit.
- Versi pertama mengambil pesan baru tiap beberapa detik. WebSocket baru dipakai kalau itu terasa lambat.

## Akibat

- Render menunggu admin. Pesanan malam hari bisa baru diproses keesokan harinya, jadi jam kerja admin perlu ditulis.
- Tidak perlu penyedia pembayaran di awal. Kalau pesanan sudah terlalu banyak untuk diperiksa satu per satu, QRIS
  dari Midtrans atau Xendit bisa mengubah status menjadi `approved` tanpa mengubah alur lainnya.
- Izin lagu dan lirik di template menjadi tanggung jawab pemilik layanan, bukan pengguna.

## Belum diputuskan

- Cara admin diberi tahu saat ada pesan baru dan ia sedang tidak membuka aplikasi.
- Batas waktu pemeriksaan oleh admin.
- Apakah lagu juga sudah ada di template.

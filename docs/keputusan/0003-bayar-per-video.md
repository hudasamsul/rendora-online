# 0003: Pengguna membayar per video

- Tanggal: 2026-12-28
- Status: model bayarnya diputuskan pemilik proyek, aturan di bawahnya masih usulan. Cara konfirmasinya diganti oleh [0004](0004-qris-dan-persetujuan-admin.md)

## Keputusan

Pengguna membayar satu kali untuk setiap video yang dirender. Tidak ada langganan. Mencoba template dan melihat
pratinjau tidak dipungut biaya.

Pembayaran dibangun sebelum rilis, jadi termasuk MVP. Uji coba oleh 10 pengguna sebelum rilis tetap gratis.

## Usulan aturan

- Harga diambil dari server saat pesanan dibuat, tidak pernah dari browser.
- Isi video dikunci saat dibayar, supaya yang dirender sama dengan yang dilihat.
- Render yang gagal karena layanan diulang tanpa bayar lagi. Kalau tetap gagal, uangnya dikembalikan.
- Mengunduh ulang video yang sama tidak dipungut biaya selama berkasnya masih disimpan.

## Belum diputuskan

- Harga, dan apakah sama untuk semua template.
- Biaya render ulang setelah pengguna mengganti foto.
- Lama penyimpanan video.

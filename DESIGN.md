# Arah desain Rendora

Dial: ENERGY 2 / RHYTHM 2 / MOTION 2

Pembacaan: halaman depan layanan video lirik, untuk pembuat konten yang tidak memakai aplikasi edit, berwarna limau dan hijau tua dengan video sebagai pusatnya.

- Pusat perhatian: nama RENDORA di Beranda, lalu video yang diputar di modal template.
- Aksen: kuning limau di tombol Daftar, tombol pertama di Beranda, dan tanda bagian yang sedang dibuka di navbar. Hijau untuk tombol utama, pilihan aktif, dan nomor langkah.
- Gradient: limau ke hijau ke hijau tua ("Gradient 3" dari gambar pilihan pemilik proyek), satu latar utuh dari atas sampai bawah di semua halaman, juga di ikon tab.
- Motif: huruf besar yang menjadi bagian dari gambar, di Beranda maupun di dalam video.
- Tema: terang saja, supaya warna tiap template terlihat apa adanya.

Urutan halaman ditetapkan pemilik proyek pada 28 Desember 2026: Beranda, Template, Cara kerja, FAQ, Footer.
Harga tidak punya bagian sendiri. Letaknya di kartu dan di modal tiap template.
Judul besar di belakang atap mengikuti gambar referensi yang ia pilih.

## Warna dan bentuk

Nilainya ada di `src/index.css`.

| Nama | Nilai | Dipakai untuk |
| --- | --- | --- |
| lime | `#e3ef26` | Awal gradient, aksen di atas warna gelap |
| pine | `#076653` | Tengah gradient, tombol utama, pilihan aktif |
| ink | `#0c342c` | Akhir gradient, navbar, teks |
| cream | `#fffdee` | Semua panel dan modal, teks di atas warna gelap |
| putih | `#ffffff` | Isian dan kotak chat |
| sand | `#f0f4d0` | Latar saat disorot |
| line | `#cfd8b4` | Garis pemisah |
| stone | `#4b5f56` | Teks pendukung dan tepi isian |

Sudut: panel 20 px, kartu 12 px, tombol dan isian 8 px. Tidak ada bayangan.

## Alasan

| Keputusan | Alasan |
| --- | --- |
| Warna Gradient 3 | Permintaan pemilik proyek, menggantikan krem dan hijau lumut |
| Satu gradient untuk semua halaman, bukan warna sendiri di tiap bagian | Permintaan pemilik proyek |
| Isi di panel krem yang seragam | Di tengah gradient tidak ada warna teks yang terbaca |
| Satu garis tepi untuk semua bagian (`wrap`) | Header, judul, dan isi mulai di garis yang sama, jadi halaman terbaca rapi |
| Kartu template hanya sampul, judul, dan harga | Permintaan pemilik proyek. Banyak template bisa dibandingkan sekilas |
| Saringan menurut tema | Pengunjung datang dengan acara di kepala, bukan nama template |
| Modal template hanya pemutar, harga, dan keterangan | Permintaan pemilik proyek. Foto baru diisi di halaman pesanan |
| Navbar gelap yang mengambang, sama di semua halaman | Tetap terpisah dari panel krem yang lewat di bawahnya, dan gradient tidak terpotong |
| Bagian yang sedang dibuka ditandai di navbar | Pengunjung tahu posisinya di halaman yang panjang |
| Di ponsel modalnya sepenuh layar | Video butuh lebar penuh |
| Pengguna hanya mengisi foto | Permintaan pemilik proyek. Lirik dan warna sudah menjadi bagian template |
| Satu kotak untuk tiap foto, bisa diisi beberapa sekaligus | Jumlah foto yang dibutuhkan langsung terlihat, dan tujuh foto tidak perlu tujuh kali memilih |
| Semua template bisa diputar penuh | Pengunjung tahu persis apa yang dibeli |
| Dua belas kartu kecil, enam sebaris di layar lebar dan tiga di ponsel, sisanya lewat "Tampilkan semua" | Banyak template terlihat sekaligus dan halaman tetap pendek |
| Tanda harga contoh ditulis sekali di atas kartu | Kartunya sempit, dan catatan yang sama tidak perlu diulang di tiap kartu |
| Enam langkah di Cara kerja | Alurnya memang enam, dari membuat akun sampai render setelah disetujui admin |
| Harga diberi tanda "(contoh)" | Angkanya belum diputuskan. Harga dan tandanya diatur di `src/landing/catalog.ts` |
| Bagian yang belum jadi disebut terang-terangan | Pengunjung tahu apa yang sudah bisa dicoba hari ini |
| Urbanist | Huruf geometris yang paling dekat dengan referensi |
| Ikon hanya di menu bawah, tombol ke atas, FAQ, dan kotak foto kosong | Di tempat lain judulnya sudah menjelaskan isinya |
| Judul RENDORA naik dari balik atap saat halaman dibuka, langit dan atapnya ikut bergeser | Memperlihatkan bahwa judulnya bagian dari foto |
| Kartu muncul berurutan saat tema diganti | Terlihat bahwa daftarnya berubah |
| Garis dan nomor Cara kerja terisi satu per satu | Menunjukkan urutan langkah, dengan cara yang sama seperti lirik terisi di video |
| Jawaban FAQ dan modal membuka dengan halus | Asal isi yang baru muncul mudah diikuti |
| Semua gerak berhenti kalau perangkat meminta gerak dikurangi | Gerak bisa membuat sebagian orang pusing |

## Foto

"Houses with green roofs by a fjord" oleh Xu Haiwei, https://unsplash.com/photos/OAQ_D243ku0, Unsplash License.
Fotonya dipisah menjadi latar dan rumah, dengan judul di antara keduanya. Langit dan lautnya digelapkan supaya teks putih terbaca.
Foto contoh di Album Kenangan dan Poster Lirik (`src/assets/album/`) adalah potongan foto yang sama.
Sampul template (`src/assets/template/`) diambil dari videonya sendiri.

Dashboard memakai huruf, warna, dan bentuk yang sama.
| Tiga foto menjadi satu video di Cara kerja | Menjelaskan layanannya tanpa perlu membaca enam langkah |
| Di ponsel dan tablet menunya di bawah layar, dengan ikon dan nama | Permintaan pemilik proyek. Mudah dijangkau ibu jari, dan namanya membuat ikon tidak perlu ditebak |
| Tombol kembali ke atas setelah satu layar | Permintaan pemilik proyek. Halamannya panjang, terutama di ponsel |
| Nama RENDORA terisi di kaki halaman | Penutup yang mengulang judul Beranda, dengan cara lirik terisi di video |
| Halaman di belakang modal diburamkan | Permintaan pemilik proyek. Mata tertuju ke video yang diputar |
| Foto Beranda dipakai lagi di Masuk dan Daftar | Pengunjung tahu masih di tempat yang sama |
| Masuk dan Daftar menyebut dirinya contoh | Akun belum disimpan, jadi kata sandi asli tidak boleh dipakai |
| Pesanan pengguna diurutkan menurut giliran | Yang dicari pengguna adalah apa yang harus dilakukan berikutnya |
| Di halaman pesanan, limau berarti giliran orang yang sedang melihat | Satu warna satu arti, dan namanya selalu tertulis |
| Video, pekerjaan utama, dan chat berdampingan di layar lebar | Admin dan pengguna bisa membalas chat tanpa meninggalkan pembayarannya |
| Formulir tolak tersembunyi sampai dibuka | Menyetujui dan menolak tidak tertukar |

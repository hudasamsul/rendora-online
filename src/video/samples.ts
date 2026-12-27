/** Isi contoh tiap template. Satu jenis video bisa dipakai banyak template dengan lirik dan warna sendiri. */
type Poster = { kind: 'poster'; light: string; dark: string; lyrics: string[] }
type Natal = {
  kind: 'natal'; title: string; credit: string; main: string; lyrics: string[]
  /** Slot kosong memakai gambar pohon, jendela, dan jalan bersalju, bukan foto contoh. */
  drawn?: boolean
}
type Album = {
  kind: 'album'; title: string; date: string; captions: [string, string, string]
  message: string; sender: string; thread: string; paper: string
}
/** shift: foto contoh pertama yang dipakai, supaya sampulnya tidak seragam. */
export type Sample = { shift?: number } & (Poster | Natal | Album)

export const TEMPLATE_SAMPLES = {
  'poster-lirik': {
    kind: 'poster', light: '#f7b512', dark: '#12305f',
    lyrics: ['Lampu kota mulai padam', 'Kita masih di jalan', 'Radio kecil bernyanyi'],
  },
  'irama-pagi': {
    kind: 'poster', shift: 3, light: '#f6ecd9', dark: '#b5371f',
    lyrics: ['Pagi datang pelan', 'Kopi belum habis', 'Kita nyanyi lagi'],
  },
  'kota-malam': {
    kind: 'poster', shift: 1, light: '#a9d6c6', dark: '#17302c',
    lyrics: ['Kota belum tidur', 'Gitar masih berbunyi', 'Satu lagu lagi'],
  },
  'jalan-jauh': {
    kind: 'poster', shift: 4, light: '#efd6a2', dark: '#6b3216',
    lyrics: ['Peta dilipat saja', 'Kita ikut angin', 'Laut sudah dekat'],
  },
  'tiup-lilin': {
    kind: 'poster', shift: 5, light: '#ffd3c4', dark: '#741d38',
    lyrics: ['Umurmu bertambah', 'Tiup lilinnya dulu', 'Kuenya kita bagi'],
  },
  'natal-sunyi': {
    kind: 'natal', drawn: true, title: 'Desember', credit: 'Untuk yang jauh', main: '#5f0d14',
    lyrics: [
      'Salju pertama turun lagi', 'Lagu lama masih sama', 'Lampu menyala di pohon kita',
      'Kamu ada di mana', 'Kamu ada di mana', 'Rindu menunggu di jendela',
      'Kursimu tetap kosong', 'Aku pulang lewat jalan kita', 'Selamat Natal dari jauh',
    ],
  },
  'malam-cemara': {
    kind: 'natal', drawn: true, title: 'Malam Cemara', credit: 'Untuk yang di rumah', main: '#12392c',
    lyrics: [
      'Angin turun dari bukit', 'Kita duduk berdekatan', 'Lonceng kecil di atas pintu',
      'Malam ini milik kita', 'Malam ini milik kita', 'Salju menutup halaman',
      'Teh kita masih panas', 'Langkah kecil di jalan putih', 'Selamat Natal semuanya',
    ],
  },
  'di-bawah-lampu': {
    kind: 'natal', shift: 2, title: 'Hari Ini', credit: 'Dua nama, satu meja', main: '#4b2438',
    lyrics: [
      'Hari ini kita berdua', 'Semua kursi sudah terisi', 'Lampu menyala satu satu',
      'Aku pilih kamu', 'Aku pilih kamu', 'Tanpa ragu kamu tersenyum',
      'Tanganmu di tanganku', 'Kita pulang bersama', 'Selamanya dimulai di sini',
    ],
  },
  'satu-lilin-lagi': {
    kind: 'natal', shift: 4, title: 'Satu Lilin', credit: 'Untuk yang bertambah umur', main: '#1b2f58',
    lyrics: [
      'Satu tahun lagi lewat', 'Kue kecil di atas meja', 'Kado kecil dari kami',
      'Panjang umur ya', 'Panjang umur ya', 'Kami menunggu kamu datang',
      'Tutup mata dulu', 'Langkah barumu dimulai', 'Selamat ulang tahun',
    ],
  },
  'rindu-pulang': {
    kind: 'natal', shift: 3, title: 'Pulang', credit: 'Untuk ibu dan bapak', main: '#5a3210',
    lyrics: [
      'Kereta terakhir sudah lewat', 'Tas kecil di pangkuan', 'Lampu dapur masih menyala',
      'Aku ingin pulang', 'Aku ingin pulang', 'Ibu menunggu di pintu',
      'Nasi masih di meja', 'Rumah itu tidak berubah', 'Aku sudah di sini',
    ],
  },
  'album-kenangan': {
    kind: 'album', title: 'Tahun yang kita simpan', date: 'Januari sampai Desember', thread: '#a63d2a', paper: '#efe5d0',
    captions: ['Hari biasa yang ternyata paling sering diingat.', 'Kita sempat berhenti, lalu tertawa lagi.', 'Sisanya cukup kita yang tahu.'],
    message: 'Terima kasih sudah ada di hampir semua halaman.', sender: 'Sampai jumpa tahun depan',
  },
  'hari-janji': {
    kind: 'album', shift: 4, title: 'Hari kita berjanji', date: 'Pagi sampai malam', thread: '#8c4a5c', paper: '#f1e6e2',
    captions: ['Pagi itu semua orang datang lebih awal.', 'Tangan kita sama-sama gemetar.', 'Lalu semuanya makan bersama.'],
    message: 'Terima kasih sudah menjadi saksi hari ini.', sender: 'Dari kami berdua',
  },
  'catatan-jalan': {
    kind: 'album', shift: 1, title: 'Catatan dari jalan', date: 'Tujuh hari, satu tas', thread: '#2f6146', paper: '#e1e7d8',
    captions: ['Hari pertama kita salah belok.', 'Yang salah belok ternyata lebih bagus.', 'Pulangnya kita lewat jalan yang sama.'],
    message: 'Tempatnya boleh lupa, perginya jangan.', sender: 'Sampai perjalanan berikutnya',
  },
  'meja-natal': {
    kind: 'album', shift: 6, title: 'Satu meja di malam Natal', date: 'Untuk yang datang dan yang jauh', thread: '#1f5a3c', paper: '#ece2cc',
    captions: ['Kursinya kurang, jadi kita duduk rapat.', 'Resep ibu, dimasak ramai-ramai.', 'Yang jauh ikut lewat telepon.'],
    message: 'Semoga tahun depan mejanya penuh lagi.', sender: 'Selamat Natal',
  },
  'setahun-tumbuh': {
    kind: 'album', shift: 2, title: 'Setahun kamu tumbuh', date: 'Dari kecil sampai hari ini', thread: '#b85a22', paper: '#dbe6ec',
    captions: ['Bulan pertama kami belum banyak tidur.', 'Lalu kamu belajar berdiri.', 'Sekarang sudah pandai memilih baju.'],
    message: 'Selamat ulang tahun, pelan-pelan saja besarnya.', sender: 'Dari kami di rumah',
  },
} satisfies Record<string, Sample>

export type TemplateId = keyof typeof TEMPLATE_SAMPLES

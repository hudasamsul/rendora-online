# Rendora Online

Layanan web pembuat video lirik dari template. React 19, TypeScript, Vite, Tailwind 4, Remotion.
Panduan lengkap: `docs/panduan-pengembangan.md`. Keputusan teknis: `docs/keputusan/`.

## Aturan kerja

- Balas dalam bahasa Indonesia. Teks untuk pengguna juga bahasa Indonesia, nama kode bahasa Inggris.
- Pengguna menjalankan `npm run dev` di terminalnya sendiri. Vite hanya mengizinkan satu server per proyek, jadi jangan menyalakan yang kedua.
- Jangan menjalankan `npm install` tanpa memberi tahu, karena bisa bentrok dengan terminal pengguna. Tulis perintah dengan `npm`, bukan `npm.cmd`.
- Selesai berarti `npm run check` lulus dan hasilnya sudah dilihat di browser.
- Commit, push, dan rilis hanya atas permintaan pengguna. Jangan bekerja langsung di `main`.
- Keputusan arsitektur baru dicatat di `docs/keputusan/` dengan nomor berikutnya.

## Aturan kode

- Semua paket `remotion` dan `@remotion/*` berversi sama persis.
- Gerak dihitung dari detik (`frame / fps`), bukan nomor frame. Nilai acak memakai `random()` dari Remotion.
- Tailwind untuk tampilan, gaya sebaris hanya untuk nilai yang berubah tiap frame.
- Isian pengguna diperiksa di server walau sudah diperiksa di browser.
- Rahasia hanya di `.env`. Variabel `VITE_` terkirim ke browser, jadi tidak boleh berisi rahasia.
- Lagu, lirik berhak cipta, foto, dan video hasil render tidak masuk repositori.

## Folder

- `src/`: halaman dan editor. `src/video/`: template Remotion.
- `album-kenangan/`: proyek contoh lama, hanya acuan dan tidak masuk Git. Jangan diimpor.

const QUESTIONS = [
  { q: 'Apakah aku harus menulis lirik?', a: 'Tidak. Lirik dan geraknya sudah ada di template. Kamu hanya memasukkan foto.' },
  { q: 'Kenapa tombol Render belum bisa diklik?', a: 'Pembayaranmu belum disetujui admin. Kalau sudah membayar, ajukan verifikasi lewat chat. Begitu admin menyetujui, tombolnya terbuka sendiri.' },
  { q: 'Foto apa yang boleh dipakai?', a: 'Foto milikmu sendiri, atau foto yang izinnya sudah kamu punya. Berkasnya JPG, PNG, atau WebP.' },
  { q: 'Seperti apa berkas yang aku terima?', a: 'Satu video MP4 tegak, 1080 x 1920 dan 60 fps. Ukurannya pas untuk Reels, TikTok, dan Shorts.' },
]

export function Questions() {
  return (
    <section id="faq" aria-labelledby="questions-title" className="panel">
      <div className="grid gap-x-16 gap-y-8 lg:grid-cols-2">
        <div>
          <h2 id="questions-title" className="title">FAQ</h2>
          <p className="mt-3 max-w-md text-xl">Hal yang perlu kamu tahu sebelum membuat video.</p>
        </div>
        <div className="border-b border-line">
          {QUESTIONS.map(({ q, a }, i) => (
            <details key={q} open={i === 0} className="answer group border-t border-line lg:first:border-t-0">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-xl font-bold hover:text-pine active:underline [&::-webkit-details-marker]:hidden">
                {q}
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0 fill-none stroke-current stroke-2 transition-transform duration-300 motion-reduce:transition-none group-open:rotate-180"><path d="M6 9l6 6 6-6" /></svg>
              </summary>
              <p className="max-w-2xl pb-5">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

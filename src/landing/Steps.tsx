import type { CSSProperties } from 'react'
import { PhotoToVideo } from './PhotoToVideo'
import { useReveal } from './useReveal'

const STEPS = [
  { title: 'Buat akun', text: 'Draf, pembayaran, dan videomu tersimpan di akun ini.' },
  { title: 'Pilih template', text: 'Putar contohnya sampai ketemu yang cocok.' },
  { title: 'Masukkan foto', text: 'Isi semua kotak foto, periksa videonya, lalu simpan sebagai draf.' },
  { title: 'Bayar lewat QRIS', text: 'Pindai kodenya dengan aplikasi bank atau dompet digital.' },
  { title: 'Kabari admin lewat chat', text: 'Ajukan verifikasi. Admin mencocokkan pembayaranmu.' },
  { title: 'Render dan unduh', text: 'Setelah admin menyetujui, tombol Render terbuka sendiri. Hasilnya video MP4.' },
]

function Step({ title, text, index }: (typeof STEPS)[number] & { index: number }) {
  const ref = useReveal<HTMLLIElement>()
  return (
    <li ref={ref} className="step relative pt-5" style={{ '--i': index } as CSSProperties}>
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-line" />
      <span aria-hidden="true" className="step-line absolute inset-x-0 top-0 h-0.5 origin-left bg-pine" />
      <span aria-hidden="true" className="step-number text-6xl leading-none font-black text-pine">{index + 1}</span>
      <h3 className="mt-4 text-xl font-bold">{title}</h3>
      <p className="mt-1">{text}</p>
    </li>
  )
}

export function Steps() {
  return (
    <section id="cara-kerja" aria-labelledby="steps-title" className="panel">
      <div className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-[1fr_auto]">
        <div>
          <h2 id="steps-title" className="title">Cara kerja</h2>
          <p className="mt-3 max-w-lg text-xl">
            Memutar template sudah bisa di halaman ini. Akun, pembayaran, dan render masih berupa contoh.
          </p>
        </div>
        <PhotoToVideo />
      </div>
      <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {STEPS.map((step, i) => <Step key={step.title} {...step} index={i} />)}
      </ol>
    </section>
  )
}

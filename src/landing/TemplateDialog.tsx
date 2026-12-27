import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { priceLabel, type Template } from './catalog'
import type { Photos } from './photo'
import { Preview } from './Preview'

/** Di sini videonya selalu memakai gambar contoh. Foto baru diisi di halaman pesanan. */
const NO_PHOTOS: Photos = []

export function TemplateDialog({ template, onClose }: { template: Template; onClose: () => void }) {
  const { id, name, theme, about, use, slots } = template
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal()
  }, [])

  // Peristiwa close dari browser bisa terlambat, dan klik berikutnya di kartu yang sama jadi hilang.
  const close = () => { dialog.current?.close(); onClose() }

  return (
    <dialog
      ref={dialog} aria-labelledby="dialog-title" onCancel={close} onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) close() }}
      className="m-auto max-h-dvh w-full max-w-none overflow-y-auto overscroll-contain bg-cream text-ink backdrop:bg-ink/45 backdrop:backdrop-blur-md max-md:min-h-dvh md:max-h-[92dvh] md:w-[min(52rem,calc(100%-4rem))] md:rounded-panel"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-cream px-5 py-3 sm:px-8">
        <h2 id="dialog-title" className="text-2xl leading-tight font-black tracking-tight sm:text-3xl">{name}</h2>
        <button type="button" onClick={close} className="btn-line px-4">Tutup</button>
      </div>

      <div className="grid gap-x-12 gap-y-8 px-5 py-6 sm:px-8 md:grid-cols-[auto_minmax(0,1fr)]">
        <div className="mx-auto w-full max-w-72 self-start md:w-[min(20rem,calc((92dvh-11.5rem)*9/16))] md:max-w-none">
          <Preview template={template} photos={NO_PHOTOS} />
        </div>

        <div className="min-w-0">
          <p className="text-4xl leading-tight font-black tracking-tight text-pine">{priceLabel(template)}</p>
          <p className="mt-1">Bayar sekali untuk satu video, lewat QRIS.</p>

          <div className="mt-6 border-t border-line pt-6">
            <h3 className="text-xl font-bold">Tentang template</h3>
            <p className="mt-2">{about}</p>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1">
              <dt className="text-stone">Tema</dt><dd>{theme}</dd>
              <dt className="text-stone">Cocok untuk</dt><dd>{use}</dd>
              <dt className="text-stone">Jumlah foto</dt><dd>{slots.length}</dd>
              <dt className="text-stone">Hasil</dt><dd>MP4 tegak, 1080 x 1920, 60 fps</dd>
            </dl>
          </div>

          <div className="mt-6 border-t border-line pt-6">
            <Link to={`/daftar?template=${id}`} className="btn-pine">Pakai template ini</Link>
            <p className="mt-2 text-base text-stone">Berikutnya kamu membuat akun, lalu memasukkan foto.</p>
          </div>
        </div>
      </div>
    </dialog>
  )
}

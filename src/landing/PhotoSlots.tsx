import { useState } from 'react'
import { PHOTO_TYPES, readPhoto, type Photos } from './photo'

type Props = {
  title: string
  slots: string[]
  photos: Photos
  /** Dipanggil dengan foto baru dan slot pertama yang berubah. */
  onAdd: (urls: string[], at: number) => void
  onReset: () => void
}

export function PhotoSlots({ title, slots, photos, onAdd, onReset }: Props) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const count = slots.filter((_, i) => photos[i]).length

  const choose = async (input: HTMLInputElement, at: number) => {
    const files = [...(input.files ?? [])].slice(0, slots.length - at)
    input.value = '' // supaya berkas yang sama bisa dipilih lagi
    if (!files.length) return
    setBusy(true)
    const read = await Promise.all(files.map(readPhoto))
    const urls = read.filter((url) => url !== null)
    const failed = read.length - urls.length
    setBusy(false)
    setError(failed ? `${failed} berkas tidak bisa dibuka. Pakai foto JPG, PNG, atau WebP.` : '')
    if (urls.length) onAdd(urls, at)
  }

  return (
    <fieldset className="min-w-0">
      <legend className="text-xl font-bold">{title}</legend>
      <p className="mt-2">Pilih satu kotak. Kalau kamu memilih beberapa foto sekaligus, kotak berikutnya ikut terisi.</p>
      <ul className={`mt-4 grid gap-3 ${slots.length > 3 ? 'grid-cols-4' : 'grid-cols-3'}`}>
        {slots.map((slot, i) => (
          <li key={slot}>
            <label className="group block rounded-control outline-offset-3 outline-ink has-focus-visible:outline-3">
              <input
                type="file" multiple accept={PHOTO_TYPES.join(',')} className="sr-only"
                onChange={(e) => choose(e.currentTarget, i)}
              />
              <span className="flex aspect-square items-center justify-center overflow-hidden rounded-control border border-dashed border-stone bg-cream group-hover:border-solid group-hover:border-pine group-hover:bg-sand group-active:bg-line">
                {photos[i]
                  ? <img src={photos[i]} alt="" width="160" height="160" className="size-full object-cover" />
                  : <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7 fill-none stroke-pine stroke-2"><path d="M12 5v14M5 12h14" /></svg>}
              </span>
              <span className="mt-1.5 block text-base leading-tight">
                {slot}<span className="sr-only">{photos[i] ? ', sudah diisi. Ganti foto' : ', masih kosong. Pilih foto'}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-3 text-base text-stone">
        {busy ? 'Membuka foto' : count ? `${count} dari ${slots.length} foto terisi.` : 'Kotak kosong memakai gambar contoh.'}
        {' '}Fotomu tetap di perangkat ini dan tidak diunggah.
      </p>
      {error && <p role="alert" className="mt-2 font-bold">{error}</p>}
      {count > 0 && <button type="button" onClick={onReset} className="btn-line mt-4">Kosongkan semua foto</button>}
    </fieldset>
  )
}

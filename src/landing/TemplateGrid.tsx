import { useState, type CSSProperties } from 'react'
import { SAMPLE_PRICES, TEMPLATES, THEMES, priceText, type Template, type Theme } from './catalog'
import { useReveal } from './useReveal'

const FIRST_SHOWN = 12 // baris penuh untuk 3, 4, maupun 6 kolom

/** Saringan tema dan kartu template. Dipakai di Beranda dan di halaman pesanan. */
export function TemplateGrid({ onPick, opensDialog = false }: { onPick: (template: Template) => void; opensDialog?: boolean }) {
  const [theme, setTheme] = useState<Theme | null>(null)
  const cards = useReveal<HTMLUListElement>()
  const [showAll, setShowAll] = useState(false)
  const found = TEMPLATES.filter((item) => !theme || item.theme === theme)

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-8">
        <div role="group" aria-label="Saring menurut tema" className="flex flex-wrap gap-x-5">
          {[null, ...THEMES].map((option) => (
            <button
              key={option ?? 'all'} type="button" aria-pressed={theme === option} onClick={() => setTheme(option)}
              className="min-h-11 min-w-11 border-b-2 border-transparent font-semibold hover:border-line active:text-pine aria-pressed:border-pine aria-pressed:text-pine"
            >
              {option ?? 'Semua'}
            </button>
          ))}
        </div>
        {SAMPLE_PRICES && <p className="py-2 text-base text-stone">Semua harga masih contoh.</p>}
      </div>

      <ul ref={cards} className="cards mt-5 grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-4 sm:gap-x-5 lg:grid-cols-6">
        {(showAll ? found : found.slice(0, FIRST_SHOWN)).map((item, i) => (
          // Kunci memuat tema, supaya kartunya muncul ulang dan terlihat bahwa daftarnya berganti.
          <li key={`${theme}-${item.id}`} style={{ '--i': i % FIRST_SHOWN } as CSSProperties}>
            <button type="button" aria-haspopup={opensDialog ? 'dialog' : undefined} onClick={() => onPick(item)} className="group block w-full text-left">
              <span className="block overflow-hidden rounded-control outline-pine group-hover:outline-3 group-hover:outline-offset-3 group-active:outline-ink">
                <img
                  src={item.cover} alt="" width="540" height="960" loading="lazy"
                  className={`aspect-4/5 w-full object-cover ${item.focus} duration-500 ease-out motion-safe:transition-transform motion-safe:group-hover:scale-106`}
                />
              </span>
              <span className="mt-2 block text-base leading-tight font-bold group-hover:text-pine">{item.name}</span>
              <span className="block text-base text-stone">{priceText(item)}</span>
            </button>
          </li>
        ))}
      </ul>
      {found.length > FIRST_SHOWN && (
        <button type="button" aria-expanded={showAll} onClick={() => setShowAll(!showAll)} className="btn-line mt-6">
          {showAll ? 'Tampilkan lebih sedikit' : `Tampilkan semua (${found.length})`}
        </button>
      )}
    </>
  )
}

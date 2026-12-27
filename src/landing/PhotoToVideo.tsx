import type { CSSProperties } from 'react'
import foto1 from '../assets/album/foto-1.webp'
import foto2 from '../assets/album/foto-2.webp'
import foto3 from '../assets/album/foto-3.webp'
import cover from '../assets/template/poster-lirik.webp'
import { useReveal } from './useReveal'

const PHOTOS = [
  { src: foto1, place: 'top-0 left-0 -rotate-6' },
  { src: foto2, place: 'top-[24%] left-[34%] rotate-5' },
  { src: foto3, place: 'top-[52%] left-[6%] -rotate-3' },
]

/** Inti layanannya dalam satu gambar: tiga foto diletakkan, garisnya berjalan, lalu videonya terbuka. */
export function PhotoToVideo() {
  const ref = useReveal<HTMLElement>()
  return (
    <figure ref={ref} className="photo-to-video w-full max-w-md">
      <div className="grid grid-cols-[1fr_1.25rem_auto] items-center gap-3 sm:grid-cols-[1fr_3rem_auto]">
        <div className="relative h-56 sm:h-64">
          {PHOTOS.map(({ src, place }, i) => (
            <img
              key={src} src={src} alt="" width="400" height="400" loading="lazy" style={{ '--i': i } as CSSProperties}
              className={`dealt absolute aspect-square w-[66%] sm:w-[58%] rounded-control border-4 border-white object-cover outline outline-line ${place}`}
            />
          ))}
        </div>
        <span aria-hidden="true" className="thread h-1 origin-left rounded-full bg-pine" />
        <img src={cover} alt="" width="540" height="960" loading="lazy" className="opened h-56 w-auto rounded-card sm:h-64" />
      </div>
      <figcaption className="mt-4 text-base text-stone">Tiga foto, satu video. Contohnya dari template Poster Lirik.</figcaption>
    </figure>
  )
}

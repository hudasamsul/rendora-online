import type { ReactNode } from 'react'
import back from '../assets/hero/faroe-back.webp'
import front from '../assets/hero/faroe-front.webp'

type Props = { title: ReactNode; className: string; photoClass?: string; children?: ReactNode }

/** Foto rumah beratap rumput dengan judul di antara langit dan atapnya. */
export function Scenery({ title, className, photoClass = 'object-[72%_50%]', children }: Props) {
  // Kedua gambar selalu setinggi wadahnya, jadi posisi judul dalam persen tinggi tetap pas dengan atapnya.
  const photo = `absolute inset-0 size-full object-cover ${photoClass}`
  return (
    <div className={`@container relative isolate overflow-hidden bg-ink text-white ${className}`}>
      <img src={back} alt="" width="2000" height="1000" fetchPriority="high" className={`scene-back ${photo}`} />
      <div className="absolute inset-0 bg-ink/20" />
      {title}
      <img src={front} alt="" width="2000" height="1000" fetchPriority="high" className={`scene-front ${photo}`} />
      {children}
    </div>
  )
}

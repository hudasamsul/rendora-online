import { Link } from 'react-router'
import { NAV } from './nav'

const PHOTO = 'https://unsplash.com/photos/houses-with-green-roofs-by-a-fjord-OAQ_D243ku0'
const linkClass = 'inline-flex min-h-11 min-w-11 items-center font-semibold decoration-2 underline-offset-4 hover:underline active:text-lime'

export function Footer() {
  return (
    <footer className="text-cream">
      <div className="wrap @container pt-10 pb-40 lg:pt-14 lg:pb-0">
        <div className="flex flex-wrap items-start justify-between gap-x-16 gap-y-6">
          <p className="max-w-md">Masih kami kerjakan. Pakai hanya foto yang izinnya kamu punya.</p>
          <nav aria-label="Kaki halaman" className="hidden gap-x-7 lg:flex">
            {NAV.map(({ label, to }) => <a key={to} href={to} className={linkClass}>{label}</a>)}
            <Link to="/masuk" className={linkClass}>Masuk</Link>
          </nav>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-10 border-t border-cream/30 pt-4 text-base">
          <p>© 2026 Rendora</p>
          <a href={PHOTO} className={linkClass}>Foto oleh Xu Haiwei di Unsplash</a>
        </div>
        <p className="wordmark mt-8 overflow-hidden text-center text-[22cqw] leading-[0.72] font-black tracking-[-0.02em] text-lime">RENDORA</p>
      </div>
    </footer>
  )
}

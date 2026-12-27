import { Link } from 'react-router'
import { useSession } from '../auth/session'
import { BottomNav } from './BottomNav'
import { NAV } from './nav'
import { useCurrentSection } from './useCurrentSection'

export function Header() {
  const current = useCurrentSection()
  const session = useSession()

  return (
    <>
      <header className="wrap sticky top-3 z-10 my-3">
        <div className="bar">
          <a href="#beranda" className="bar-brand lg:w-52">RENDORA</a>
          <nav aria-label="Utama" className="hidden gap-1 lg:flex">
            {NAV.map(({ label, to }) => (
              <a key={to} href={to} aria-current={to === current ? 'location' : undefined} className="bar-link">{label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-1 lg:w-52 lg:justify-end">
            {!session && <Link to="/masuk" className="bar-link max-lg:hidden">Masuk</Link>}
            <Link to={session ? '/dashboard' : '/daftar'} className="btn bg-lime px-5 whitespace-nowrap text-ink hover:bg-white active:bg-sand">
              {session ? 'Pesanan' : 'Daftar'}
            </Link>
          </div>
        </div>
      </header>
      <BottomNav items={[
        ...NAV.map((item) => ({ ...item, current: item.to === current })),
        session ? { label: 'Pesanan', to: '/dashboard', icon: 'orders' } : { label: 'Masuk', to: '/masuk', icon: 'user' },
      ]} />
    </>
  )
}

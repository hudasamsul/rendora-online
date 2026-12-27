import { Suspense } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { signOut, useSession } from '../auth/session'
import { BottomNav, type NavItem } from '../landing/BottomNav'
import { ScrollTop } from '../pages/ScrollTop'

const NEW_ORDER = '/dashboard/baru'

/** Kerangka halaman pesanan dan admin. Selama masih contoh, kedua sisi bisa dibuka bergantian. */
export function AppLayout() {
  const { pathname } = useLocation()
  const session = useSession()
  const admin = pathname.startsWith('/admin')
  const picking = pathname === NEW_ORDER
  const other = admin ? pathname.replace('/admin', '/dashboard') : picking ? '/admin' : pathname.replace('/dashboard', '/admin')

  const items: NavItem[] = admin
    ? [{ label: 'Semua pesanan', to: '/admin', icon: 'orders', current: true }]
    : [
        { label: 'Pesanan saya', to: '/dashboard', icon: 'orders', current: !picking },
        { label: 'Buat pesanan', to: NEW_ORDER, icon: 'add', current: picking },
      ]

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="wrap sticky top-3 z-10 mt-3">
        <div className="bar">
          <Link to="/" className="bar-brand">RENDORA{admin && <span className="ml-2 font-semibold text-lime">Admin</span>}</Link>
          <div className="flex items-center gap-1">
            <nav aria-label="Utama" className="hidden gap-1 lg:flex">
              {items.map(({ label, to, current }) => <Link key={to} to={to} aria-current={current ? 'page' : undefined} className="bar-link">{label}</Link>)}
            </nav>
            {!admin && (session
              ? <Link to="/" onClick={signOut} className="bar-link">Keluar</Link>
              : <Link to="/masuk" className="bar-link">Masuk</Link>)}
          </div>
        </div>
      </header>
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 pt-2 text-base">
        <p>Mode contoh. Datanya kembali seperti semula saat halaman dimuat ulang.</p>
        <Link to={other} className="inline-flex min-h-11 items-center font-bold underline underline-offset-4 hover:no-underline active:text-pine">
          {admin ? 'Lihat sebagai pengguna' : 'Lihat sebagai admin'}
        </Link>
      </div>
      <main className="wrap grid grid-cols-1 content-start gap-3 pt-1 pb-28 sm:gap-5 lg:pb-8">
        <Suspense fallback={<p className="panel-tight">Membuka halaman</p>}><Outlet /></Suspense>
      </main>
      <BottomNav items={[{ label: 'Beranda', to: '/', icon: 'home' }, ...items]} />
      <ScrollTop className="bottom-24 lg:bottom-6" />
    </div>
  )
}

import { Link } from 'react-router'
import { usePage } from './usePage'

type Props = { title: string; heading: string; children: React.ReactNode }

/** Halaman satu pesan: akun yang belum dibuka dan alamat yang tidak ada. */
export function NoticePage({ title, heading, children }: Props) {
  usePage(`${title} | Rendora`)
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="wrap mt-3">
        <div className="bar"><Link to="/" className="bar-brand">RENDORA</Link></div>
      </header>
      <main className="wrap flex grow flex-col py-3 sm:pb-6">
        <div className="panel flex grow flex-col justify-center">
          <h1 className="max-w-3xl text-5xl leading-none font-black tracking-tight sm:text-7xl">{heading}</h1>
          <p className="mt-6 max-w-xl text-xl">{children}</p>
          <Link to="/" className="btn-pine mt-8 self-start">Kembali ke beranda</Link>
        </div>
      </main>
    </div>
  )
}

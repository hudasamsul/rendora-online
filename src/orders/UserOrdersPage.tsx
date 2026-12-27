import { Link } from 'react-router'
import { useSession } from '../auth/session'
import { usePage } from '../pages/usePage'
import { OrderCard } from './OrderCard'
import type { Order } from './orders'
import { isTurnOf } from './status'
import { ME, useOrders } from './store'

/** Yang menunggu pengguna lebih dulu, lalu yang sedang diproses, lalu yang selesai. */
const rank = (order: Order) => (isTurnOf('user', order) ? 0 : order.status === 'done' ? 2 : 1)

export default function UserOrdersPage() {
  usePage('Pesanan saya | Rendora')
  const session = useSession()
  const mine = useOrders().filter(({ customer }) => customer === ME).sort((a, b) => rank(a) - rank(b) || b.updatedAt - a.updatedAt)
  const turns = mine.filter((order) => isTurnOf('user', order)).length

  return (
    <div className="panel-tight">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div className="min-w-0">
          <h1 className="title">Pesanan saya</h1>
          <p className="mt-3 text-xl break-words">
            {session && `Halo, ${session.name}. `}
            {turns ? `${turns} pesanan menunggu langkahmu.` : 'Tidak ada yang perlu kamu kerjakan sekarang.'}
          </p>
        </div>
        <Link to="/dashboard/baru" className="btn-pine">Buat pesanan baru</Link>
      </div>
      {mine.length ? (
        <ul aria-label="Daftar pesanan" className="mt-7 grid grid-cols-1 gap-3 sm:gap-5 md:grid-cols-2">
          {mine.map((order) => <li key={order.id}><OrderCard order={order} /></li>)}
        </ul>
      ) : <p className="mt-7 border-t border-line pt-6">Belum ada pesanan. Pilih satu template untuk mulai.</p>}
    </div>
  )
}

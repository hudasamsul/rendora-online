import { useState } from 'react'
import { Link } from 'react-router'
import { priceLabel } from '../landing/catalog'
import { usePage } from '../pages/usePage'
import type { Order, Status } from './orders'
import { reviewQueue, submittedAt, templateOf, timeText, waitText } from './status'
import { StatusTag } from './StatusTag'
import { useOrders } from './store'
import { useNow } from './useNow'

const FILTERS: { label: string; match: Status[] | null }[] = [
  { label: 'Perlu diperiksa', match: ['awaiting_review'] },
  { label: 'Di tangan pengguna', match: ['draft', 'rejected', 'approved'] },
  { label: 'Render dan selesai', match: ['rendering', 'done'] },
  { label: 'Semua', match: null },
]
const columns = 'lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_11rem_9rem_13rem]'

function Row({ order, now }: { order: Order; now: number }) {
  const template = templateOf(order)
  const waiting = order.status === 'awaiting_review'
  return (
    <li className="border-t border-line">
      <Link to={`/admin/${order.id}`} className={`group grid grid-cols-[4rem_minmax(0,1fr)] gap-x-4 gap-y-0.5 rounded-control py-4 transition-colors hover:bg-sand active:bg-line lg:-mx-3 lg:items-center lg:gap-x-6 lg:px-3 lg:py-3 ${columns}`}>
        <span className="row-span-5 flex min-w-0 items-start gap-4 lg:row-span-1 lg:items-center">
          <img src={template.cover} alt="" width="540" height="960" className={`h-20 w-16 shrink-0 rounded-control object-cover lg:h-16 lg:w-13 ${template.focus}`} />
          <span className="hidden min-w-0 lg:block">
            <span className="block text-xl leading-tight font-bold group-hover:underline">{template.name}</span>
            <span className="text-base text-stone">{order.id}</span>
          </span>
        </span>
        <span className="text-xl leading-tight font-bold lg:hidden">{template.name} <span className="text-base font-medium text-stone">{order.id}</span></span>
        <span className="min-w-0 break-words">{order.customer}</span>
        <span className="font-bold whitespace-nowrap lg:text-right">{priceLabel(order)}</span>
        <span className="text-base text-stone lg:text-inherit">{waiting ? <><span className="lg:hidden">Menunggu </span>{waitText(submittedAt(order), now)}</> : timeText(order.updatedAt)}</span>
        <span className="mt-1.5 lg:mt-0"><StatusTag order={order} as="admin" /></span>
      </Link>
    </li>
  )
}

export default function AdminOrdersPage() {
  usePage('Semua pesanan | Rendora')
  const [filter, setFilter] = useState(FILTERS[0])
  const [search, setSearch] = useState('')
  const orders = useOrders()
  const now = useNow()

  const inside = ({ match }: (typeof FILTERS)[number]) => orders.filter(({ status }) => !match || match.includes(status))
  const waiting = reviewQueue(orders)
  const words = search.trim().toLowerCase()
  const found = (filter === FILTERS[0] ? waiting : inside(filter)).filter((order) =>
    [order.id, order.customer, templateOf(order).name].some((text) => text.toLowerCase().includes(words)))

  return (
    <div className="panel-tight">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div>
          <h1 className="title">Semua pesanan</h1>
          <p className="mt-3 text-xl">
            {waiting.length
              ? `${waiting.length} pembayaran perlu diperiksa. Yang terlama sudah menunggu ${waitText(submittedAt(waiting[0]), now)}.`
              : 'Tidak ada pembayaran yang perlu diperiksa.'}
          </p>
        </div>
        {waiting.length > 0 && <Link to={`/admin/${waiting[0].id}`} className="btn-pine">Periksa yang terlama</Link>}
      </div>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div role="group" aria-label="Saring pesanan" className="flex flex-wrap gap-2">
          {FILTERS.map((option) => (
            <button
              key={option.label} type="button" aria-pressed={filter === option} onClick={() => setFilter(option)}
              className="min-h-11 rounded-control border border-stone px-3.5 text-base font-semibold transition-colors hover:bg-sand active:bg-line aria-pressed:border-pine aria-pressed:bg-pine aria-pressed:text-white"
            >
              {option.label} ({inside(option).length})
            </button>
          ))}
        </div>
        <div className="w-full sm:w-72">
          <label htmlFor="search" className="text-base font-bold">Cari nomor, pemesan, atau template</label>
          <input id="search" type="search" value={search} autoComplete="off" onChange={(e) => setSearch(e.target.value)} className="field mt-1" />
        </div>
      </div>

      <div aria-hidden="true" className={`mt-7 hidden gap-x-6 pb-2 text-base text-stone lg:grid ${columns}`}>
        <span>Pesanan</span><span>Pemesan</span><span className="text-right">Harus dibayar</span><span>{filter === FILTERS[0] ? 'Menunggu' : 'Terakhir'}</span><span>Status</span>
      </div>
      <ul className="border-b border-line max-lg:mt-6">
        {found.map((order) => <Row key={order.id} order={order} now={now} />)}
      </ul>
      {!found.length && (
        <p role="status" className="py-8">{words ? `Tidak ada pesanan yang cocok dengan "${search.trim()}" di saringan ini.` : 'Tidak ada pesanan di saringan ini.'}</p>
      )}
    </div>
  )
}

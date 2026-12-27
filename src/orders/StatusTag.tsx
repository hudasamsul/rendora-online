import type { Order, Role } from './orders'
import { STATUS_TEXT, isTurnOf } from './status'

/** Status pesanan. Latar limau berarti giliran orang yang sedang melihatnya. */
export function StatusTag({ order, as }: { order: Order; as: Role }) {
  const look = isTurnOf(as, order) ? 'border-ink bg-lime' : order.status === 'done' ? 'border-pine bg-pine text-white' : 'border-stone'
  return <span className={`inline-block rounded-control border px-2.5 py-0.5 text-base leading-snug font-bold ${look}`}>{STATUS_TEXT[order.status]}</span>
}

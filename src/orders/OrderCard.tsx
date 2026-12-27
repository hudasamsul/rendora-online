import { Link } from 'react-router'
import { priceLabel } from '../landing/catalog'
import type { Order } from './orders'
import { STEPS, nextText, stepOf, templateOf, timeText } from './status'
import { StatusTag } from './StatusTag'

/** Satu pesanan di dashboard pengguna. Seluruh kartunya membuka pesanan itu. */
export function OrderCard({ order }: { order: Order }) {
  const template = templateOf(order)
  const step = stepOf(order)
  return (
    <Link to={`/dashboard/${order.id}`} className="group flex h-full gap-4 rounded-card border border-line bg-white p-3 transition-colors hover:border-pine active:bg-sand sm:gap-5 sm:p-4">
      <span className="w-20 shrink-0 min-[22.5rem]:w-24 overflow-hidden rounded-control sm:w-28">
        <img src={template.cover} alt="" width="540" height="960" className={`size-full object-cover ${template.focus} duration-500 ease-out motion-safe:transition-transform motion-safe:group-hover:scale-106`} />
      </span>
      <span className="flex min-w-0 grow flex-col items-start">
        <StatusTag order={order} as="user" />
        <span className="mt-2 text-2xl leading-tight font-black tracking-tight group-hover:text-pine">{template.name}</span>
        <span className="text-base text-stone">{order.id}, {timeText(order.updatedAt)}</span>
        <span className="text-base">{priceLabel(order)}</span>
        <span className="mt-auto w-full pt-4">
          <span className="grid grid-cols-4 gap-1" aria-hidden="true">
            {STEPS.map((name, i) => <span key={name} className={`h-1.5 rounded-full ${i < step ? 'bg-pine' : i === step ? 'bg-lime outline outline-ink' : 'bg-line'}`} />)}
          </span>
          <span className="mt-2 block leading-snug font-bold">
            <span className="sr-only">Tahap {Math.min(step + 1, STEPS.length)} dari {STEPS.length}. </span>{nextText(order)}
          </span>
        </span>
      </span>
    </Link>
  )
}

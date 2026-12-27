import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { priceLabel } from '../landing/catalog'
import { Preview } from '../landing/Preview'
import { usePage } from '../pages/usePage'
import { MissingOrder } from './MissingOrder'
import { OrderFrame } from './OrderFrame'
import type { Action, Order, Status } from './orders'
import { reviewQueue, submittedAt, templateOf, timeText } from './status'
import { dispatch, useOrders } from './store'

type FormProps = {
  id: string
  name: string
  label: string
  maxLength: number
  submit: string
  submitClass: string
  action: (text: string) => Action
}

function ReviewForm({ id, name, label, maxLength, submit, submitClass, action }: FormProps) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const send = (e: React.SubmitEvent) => {
    e.preventDefault()
    setError(dispatch(id, action(text)) ?? '')
  }
  return (
    <form onSubmit={send}>
      <label htmlFor={name} className="font-bold">{label}</label>
      <input
        id={name} type="text" value={text} autoComplete="off" maxLength={maxLength}
        aria-invalid={error ? true : undefined} aria-describedby={error ? `${name}-error` : undefined}
        onChange={(e) => setText(e.target.value)} className="field mt-2"
      />
      {error && <p id={`${name}-error`} role="alert" className="mt-2 font-bold">{error}</p>}
      <button type="submit" className={`${submitClass} mt-4 w-full`}>{submit}</button>
    </form>
  )
}

const NOTE: Record<Exclude<Status, 'awaiting_review'>, string> = {
  draft: 'Pengguna belum mengajukan verifikasi.',
  rejected: 'Pembayaran ditolak. Pengguna bisa mengajukan lagi.',
  approved: 'Pembayaran disetujui. Pengguna sekarang bisa merender videonya.',
  rendering: 'Videonya sedang dirender.',
  done: 'Videonya sudah selesai.',
}

function Details({ order, next }: { order: Order; next?: Order }) {
  const template = templateOf(order)
  const { id, customer, status, reference, rejection, photos, updatedAt } = order
  return (
    <OrderFrame
      order={order} as="admin" title={`Pesanan ${id}`} note={`${customer}, ${template.name}`}
      preview={<Preview template={template} photos={photos} />}
    >
      <section aria-labelledby="review-title" className="panel-tight">
        <h2 id="review-title" className="text-2xl font-bold">Pembayaran</h2>
        <p className="mt-3 text-4xl leading-tight font-black tracking-tight text-pine">{priceLabel(order)}</p>
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
          <dt className="text-stone">{status === 'awaiting_review' ? 'Diajukan' : 'Terakhir berubah'}</dt><dd>{timeText(status === 'awaiting_review' ? submittedAt(order) : updatedAt)}</dd>
          <dt className="text-stone">Foto</dt><dd>{photos.filter(Boolean).length} dari {photos.length}</dd>
          {reference && <><dt className="text-stone">Nomor rujukan</dt><dd className="break-all">{reference}</dd></>}
          {rejection && <><dt className="text-stone">Alasan ditolak</dt><dd className="break-words">{rejection}</dd></>}
        </dl>
        {status === 'awaiting_review' ? (
          <div className="mt-6 border-t border-line pt-6">
            <p className="mb-4">Cocokkan jumlah dan waktunya dengan mutasi QRIS, bukan dengan tangkapan layar.</p>
            <ReviewForm
              id={id} name="reference" label="Nomor rujukan dari mutasi QRIS" maxLength={40}
              submit="Setujui pembayaran" submitClass="btn-pine" action={(text) => ({ type: 'approve', reference: text })}
            />
            <details className="answer group mt-5 border-t border-line pt-2">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-bold hover:text-pine active:underline [&::-webkit-details-marker]:hidden">
                Pembayarannya tidak cocok?
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0 fill-none stroke-current stroke-2 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"><path d="M6 9l6 6 6-6" /></svg>
              </summary>
              <div className="px-1 pt-2 pb-1">
                <ReviewForm
                  id={id} name="reason" label="Alasan, akan dibaca pengguna" maxLength={200}
                  submit="Tolak pembayaran" submitClass="btn-line" action={(text) => ({ type: 'reject', reason: text })}
                />
              </div>
            </details>
          </div>
        ) : (
          <div className="mt-6 border-t border-line pt-6">
            <p role="status">{NOTE[status]}</p>
            {next && <Link to={`/admin/${next.id}`} className="btn-pine mt-4">Periksa {next.id} berikutnya</Link>}
          </div>
        )}
      </section>
    </OrderFrame>
  )
}

export default function AdminOrderPage() {
  const { id } = useParams()
  usePage(`Pesanan ${id} | Admin Rendora`)
  const orders = useOrders()
  const order = orders.find((item) => item.id === id)
  const [next] = reviewQueue(orders).filter((item) => item.id !== id)
  return order ? <Details key={order.id} order={order} next={next} /> : <MissingOrder back="/admin" />
}

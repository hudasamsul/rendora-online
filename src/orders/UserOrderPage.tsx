import { useState } from 'react'
import { useParams } from 'react-router'
import { priceLabel } from '../landing/catalog'
import { placePhotos, releasePhotos } from '../landing/photo'
import { PhotoSlots } from '../landing/PhotoSlots'
import { Preview } from '../landing/Preview'
import type { Cue } from '../landing/Stage'
import { usePage } from '../pages/usePage'
import { MissingOrder } from './MissingOrder'
import { OrderFrame } from './OrderFrame'
import { canRender, photosReady, type Order, type Status } from './orders'
import { STEPS, nextText, stepOf, templateOf } from './status'
import { ME, dispatch, useOrders } from './store'

const RENDER_NOTE: Record<Status, string> = {
  draft: 'Terkunci sampai pembayaranmu disetujui admin.',
  awaiting_review: 'Terkunci. Tombol ini terbuka sendiri setelah admin menyetujui pembayaranmu.',
  rejected: 'Terkunci sampai pembayaranmu disetujui admin.',
  approved: 'Pembayaranmu sudah disetujui. Fotonya tidak bisa diganti lagi.',
  rendering: 'Simulasi render, sekitar empat detik.',
  done: 'Videomu selesai. Unduhan belum tersedia di mode contoh.',
}

function Payment({ order }: { order: Order }) {
  const ready = photosReady(order)
  return (
    <section aria-labelledby="pay-title" className="panel-tight">
      <h2 id="pay-title" className="text-2xl font-bold">Bayar lewat QRIS</h2>
      {order.rejection && <p className="mt-3 rounded-control border border-ink bg-white p-4"><strong>Pembayaran ditolak.</strong> {order.rejection}</p>}
      {ready ? (
        <div className="mt-4 grid gap-6 sm:grid-cols-[11rem_1fr] md:max-lg:grid-cols-1">
          <div className="flex aspect-square w-44 items-center justify-center rounded-card border border-dashed border-stone bg-white p-4 text-center font-bold">
            Tempat kode QRIS
          </div>
          <div>
            <p className="text-3xl leading-tight font-black tracking-tight text-pine">{priceLabel(order)}</p>
            <p className="mt-2">Pindai kodenya dan bayar sesuai jumlah ini. Setelah itu ajukan verifikasi, dan fotomu akan dikunci.</p>
            <button type="button" onClick={() => dispatch(order.id, { type: 'submit' })} className="btn-pine mt-4">
              {order.status === 'rejected' ? 'Ajukan lagi' : 'Saya sudah bayar'}
            </button>
          </div>
        </div>
      ) : <p className="mt-2">Isi semua kotak foto dulu. Kode QRIS muncul di sini.</p>}
    </section>
  )
}

/** Empat tahap pesanan. Limau untuk tahap yang sedang berjalan. */
function Progress({ order }: { order: Order }) {
  const step = stepOf(order)
  return (
    <ol aria-label="Tahap pesanan" className="mt-7 grid grid-cols-4">
      {STEPS.map((name, i) => (
        <li key={name} aria-current={i === step ? 'step' : undefined} className="relative min-w-0 text-center">
          {i > 0 && <span aria-hidden="true" className={`absolute top-5 right-1/2 h-1 w-full -translate-y-1/2 transition-colors duration-500 ${i <= step ? 'bg-pine' : 'bg-line'}`} />}
          <span className={`relative z-1 mx-auto flex size-10 items-center justify-center rounded-full border-2 font-black transition-colors duration-500 ${i < step ? 'border-pine bg-pine text-white' : i === step ? 'border-ink bg-lime' : 'border-line bg-cream text-stone'}`}>
            {i < step ? <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-3"><path d="M6 12.5l4 4 8-9" /></svg> : i + 1}
          </span>
          <span className={`mt-2 block text-base leading-tight ${i === step ? 'font-bold' : i > step ? 'text-stone' : ''}`}>{name}{i < step && <span className="sr-only">, selesai</span>}</span>
        </li>
      ))}
    </ol>
  )
}

function Details({ order }: { order: Order }) {
  const [cue, setCue] = useState<Cue | null>(null)
  const template = templateOf(order)
  const { id, photos, status } = order
  const { slots } = template

  const add = (urls: string[], at: number) => {
    dispatch(id, { type: 'photos', photos: placePhotos(photos, slots.length, urls, at) })
    setCue({ slot: at })
  }
  const clear = () => {
    releasePhotos(photos)
    dispatch(id, { type: 'photos', photos: slots.map(() => undefined) })
  }

  return (
    <OrderFrame
      order={order} as="user" title={template.name} note={`${id}, ${priceLabel(order)}. ${nextText(order)}.`}
      top={<Progress order={order} />} preview={<Preview template={template} photos={photos} cue={cue} />}
    >
      {status === 'draft' && <div className="panel-tight"><PhotoSlots title="Masukkan foto" slots={slots} photos={photos} onAdd={add} onReset={clear} /></div>}
      {(status === 'draft' || status === 'rejected') && <Payment order={order} />}
      <section aria-labelledby="render-title" className="panel-tight">
        <h2 id="render-title" className="text-2xl font-bold">Render video</h2>
        <p id="render-note" role="status" className="mt-2">{RENDER_NOTE[status]}</p>
        <button
          type="button" disabled={!canRender(order)} aria-describedby="render-note"
          onClick={() => dispatch(id, { type: 'render' })} className="btn-pine mt-4 w-full"
        >
          {status === 'rendering' ? 'Sedang dirender' : status === 'done' ? 'Sudah dirender' : 'Render'}
        </button>
      </section>
    </OrderFrame>
  )
}

export default function UserOrderPage() {
  const { id } = useParams()
  usePage(`Pesanan ${id} | Rendora`)
  const order = useOrders().find((item) => item.id === id && item.customer === ME)
  return order ? <Details key={order.id} order={order} /> : <MissingOrder back="/dashboard" />
}

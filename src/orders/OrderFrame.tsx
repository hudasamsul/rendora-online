import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { Order, Role } from './orders'
import { Chat } from './Chat'
import { StatusTag } from './StatusTag'

type Props = {
  order: Order
  as: Role
  title: string
  /** Baris keterangan di bawah judul. */
  note: string
  /** Isi tambahan di panel judul. */
  top?: ReactNode
  preview: ReactNode
  children: ReactNode
}

/** Susunan halaman satu pesanan: judul, lalu video, pekerjaan utama, dan chat. Sama untuk pengguna dan admin. */
export function OrderFrame({ order, as, title, note, top, preview, children }: Props) {
  const [back, backText] = as === 'admin' ? ['/admin', 'Semua pesanan'] : ['/dashboard', 'Pesanan saya']
  return (
    <>
      <div className="panel-tight">
        <Link to={back} className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline active:text-pine">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2"><path d="M15 5l-7 7 7 7" /></svg>
          {backText}
        </Link>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <div className="min-w-0">
            <h1 className="title">{title}</h1>
            <p className="mt-2 break-words text-stone">{note}</p>
          </div>
          <p role="status"><StatusTag order={order} as={as} /></p>
        </div>
        {top}
      </div>
      <div className="grid grid-cols-1 items-start gap-3 sm:gap-5 md:grid-cols-[17rem_minmax(0,1fr)] xl:grid-cols-[17rem_minmax(0,1fr)_22rem]">
        {/* Pekerjaan utama lebih dulu di ponsel. Mulai dari tablet, videonya pindah ke kiri. */}
        <div className="grid min-w-0 grid-cols-1 gap-3 sm:gap-5 md:col-start-2 md:row-start-1">{children}</div>
        <div className="panel-tight md:sticky md:top-24 md:col-start-1 md:row-span-2 md:row-start-1 md:p-4 xl:row-span-1">
          <div className="mx-auto max-w-72">{preview}</div>
        </div>
        <div className="panel-tight min-w-0 md:col-start-2 xl:col-start-3 xl:row-start-1 xl:p-6"><Chat order={order} as={as} /></div>
      </div>
    </>
  )
}

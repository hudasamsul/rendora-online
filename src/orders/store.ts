import { useSyncExternalStore } from 'react'
import { TEMPLATES, type Template } from '../landing/catalog'
import { SAMPLES } from '../landing/scene'
import { applyAction, type Action, type Order } from './orders'

// TODO: ganti dengan API. Data ini hanya hidup di memori dan kembali ke contoh saat halaman dimuat ulang.
const RENDER_MS = 4000
const MINUTE = 60_000
const began = Date.now()

/** Pengguna yang sedang "masuk" di mode contoh. */
export const ME = 'Pengguna contoh A'

function sample(id: string, customer: string, templateId: string, minutes: number, rest: Partial<Order>): Order {
  const template = TEMPLATES.find((item) => item.id === templateId) ?? TEMPLATES[0]
  const at = began - minutes * MINUTE
  return {
    id, customer, templateId, price: template.price, photos: SAMPLES.slice(0, template.slots.length),
    status: 'draft', messages: [], updatedAt: at, ...rest,
  }
}

let orders: Order[] = [
  sample('R-1004', ME, 'poster-lirik', 6, {
    status: 'awaiting_review', submittedAt: began - 7 * MINUTE,
    messages: [
      { from: 'system', text: 'Pengguna mengajukan verifikasi pembayaran.', at: began - 7 * MINUTE },
      { from: 'user', text: 'Halo admin, saya sudah bayar lewat QRIS. Mohon dicek.', at: began - 6 * MINUTE },
    ],
  }),
  sample('R-1003', 'Pengguna contoh B', 'album-kenangan', 25, {
    status: 'awaiting_review',
    messages: [{ from: 'system', text: 'Pengguna mengajukan verifikasi pembayaran.', at: began - 25 * MINUTE }],
  }),
  sample('R-1002', ME, 'natal-sunyi', 90, {
    status: 'rejected', rejection: 'Pembayaran belum masuk di mutasi.',
    messages: [
      { from: 'system', text: 'Pengguna mengajukan verifikasi pembayaran.', at: began - 120 * MINUTE },
      { from: 'system', text: 'Admin menolak pembayaran: Pembayaran belum masuk di mutasi.', at: began - 90 * MINUTE },
    ],
  }),
  sample('R-1001', 'Pengguna contoh C', 'poster-lirik', 1500, {
    status: 'done', reference: 'CONTOH01',
    messages: [{ from: 'system', text: 'Render selesai.', at: began - 1500 * MINUTE }],
  }),
]
let lastNumber = 1004
const listeners = new Set<() => void>()

function save(next: Order[]) {
  orders = next
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export const useOrders = () => useSyncExternalStore(subscribe, () => orders)

/** Mengembalikan pesan galat, atau undefined kalau berhasil. */
export function dispatch(id: string, action: Action): string | undefined {
  const result = applyAction(orders, id, action, Date.now())
  if (result.error) return result.error
  save(result.orders)
  if (action.type === 'render') setTimeout(() => dispatch(id, { type: 'finish' }), RENDER_MS)
}

export function createOrder({ id: templateId, price, slots }: Template): string {
  const id = `R-${++lastNumber}`
  save([{
    id, customer: ME, templateId, price, photos: slots.map(() => undefined),
    status: 'draft', messages: [], updatedAt: Date.now(),
  }, ...orders])
  return id
}

import { TEMPLATES } from '../landing/catalog'
import { photosReady, type Order, type Role, type Status } from './orders'

export const STATUS_TEXT: Record<Status, string> = {
  draft: 'Draf',
  awaiting_review: 'Menunggu persetujuan',
  rejected: 'Pembayaran ditolak',
  approved: 'Siap dirender',
  rendering: 'Sedang dirender',
  done: 'Selesai',
}

/** Siapa yang harus bertindak supaya pesanannya maju. */
const TURN: Partial<Record<Status, Role>> = { draft: 'user', awaiting_review: 'admin', rejected: 'user', approved: 'user' }
export const isTurnOf = (role: Role, { status }: Order) => TURN[status] === role

export const STEPS = ['Foto', 'Bayar', 'Dicek', 'Render']
const STEP_OF: Record<Exclude<Status, 'draft'>, number> = { awaiting_review: 2, rejected: 1, approved: 3, rendering: 3, done: 4 }
/** Tahap yang sedang berjalan. Sama dengan jumlah tahap kalau sudah selesai semua. */
export const stepOf = (order: Order) => (order.status === 'draft' ? Number(photosReady(order)) : STEP_OF[order.status])

/** Yang perlu dilakukan pengguna berikutnya. */
export function nextText(order: Order): string {
  switch (order.status) {
    case 'draft': {
      const left = order.photos.filter((photo) => !photo).length
      return left ? `Isi ${left} foto lagi` : 'Bayar lewat QRIS'
    }
    case 'awaiting_review': return 'Tunggu admin memeriksa pembayaranmu'
    case 'rejected': return 'Cek pembayaranmu, lalu ajukan lagi'
    case 'approved': return 'Render videomu'
    case 'rendering': return 'Tunggu rendernya selesai'
    case 'done': return 'Videomu sudah selesai'
  }
}

const time = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
export const timeText = (at: number) => time.format(at)

/** Lama menunggu, misalnya "25 menit". */
export function waitText(from: number, now: number): string {
  const minutes = Math.max(0, Math.floor((now - from) / 60_000))
  if (minutes < 1) return 'kurang dari semenit'
  if (minutes < 60) return `${minutes} menit`
  return minutes < 1440 ? `${Math.floor(minutes / 60)} jam` : `${Math.floor(minutes / 1440)} hari`
}

/** Pembayaran yang perlu diperiksa, yang paling lama menunggu lebih dulu. */
export const reviewQueue = (orders: Order[]) =>
  orders.filter(({ status }) => status === 'awaiting_review').sort((a, b) => submittedAt(a) - submittedAt(b))
export const submittedAt = (order: Order) => order.submittedAt ?? order.updatedAt

export const templateOf = ({ templateId }: Order) => TEMPLATES.find(({ id }) => id === templateId) ?? TEMPLATES[0]

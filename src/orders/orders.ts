/** Aturan pesanan (docs/keputusan/0004). Tidak bergantung pada browser, supaya nanti dipakai juga oleh server. */
export type Status = 'draft' | 'awaiting_review' | 'rejected' | 'approved' | 'rendering' | 'done'
export type Role = 'user' | 'admin'
export type Message = { from: Role | 'system'; text: string; at: number }

export type Order = {
  id: string
  customer: string
  templateId: string
  /** Disalin saat pesanan dibuat, jadi tidak ikut berubah kalau harga template berubah. */
  price: number
  /** Satu isian untuk tiap slot. */
  photos: (string | undefined)[]
  status: Status
  /** Nomor rujukan dari mutasi QRIS, hanya untuk admin. */
  reference?: string
  rejection?: string
  messages: Message[]
  updatedAt: number
  /** Terakhir kali verifikasi diajukan. Tidak berubah oleh chat, jadi urutan antreannya tetap. */
  submittedAt?: number
}

export type Action =
  | { type: 'photos'; photos: (string | undefined)[] }
  | { type: 'submit' }
  | { type: 'approve'; reference: string }
  | { type: 'reject'; reason: string }
  | { type: 'render' }
  | { type: 'finish' }
  | { type: 'message'; from: Role; text: string }

export type Result = { orders: Order[]; error?: string }

export const MESSAGE_MAX = 500

export const photosReady = ({ photos }: Order) => photos.every(Boolean)
export const canRender = ({ status }: Order) => status === 'approved'

const ALLOWED: Record<Exclude<Action['type'], 'message'>, Status[]> = {
  photos: ['draft'],
  submit: ['draft', 'rejected'],
  approve: ['awaiting_review'],
  reject: ['awaiting_review'],
  render: ['approved'],
  finish: ['rendering'],
}

export function applyAction(orders: Order[], id: string, action: Action, at: number): Result {
  const order = orders.find((item) => item.id === id)
  const fail = (error: string): Result => ({ orders, error })
  if (!order) return fail('Pesanan tidak ditemukan.')
  if (action.type !== 'message' && !ALLOWED[action.type].includes(order.status)) {
    return fail('Status pesanan sudah berubah, jadi tindakan ini tidak bisa dilakukan.')
  }

  const save = (change: Partial<Order>, message?: Omit<Message, 'at'>): Result => {
    const messages = message ? [...order.messages, { ...message, at }] : order.messages
    return { orders: orders.map((item) => (item === order ? { ...order, ...change, messages, updatedAt: at } : item)) }
  }
  const system = (text: string) => ({ from: 'system' as const, text })

  switch (action.type) {
    case 'photos':
      return save({ photos: action.photos })
    case 'submit':
      if (!photosReady(order)) return fail('Isi semua kotak foto dulu.')
      return save({ status: 'awaiting_review', rejection: undefined, submittedAt: at }, system('Pengguna mengajukan verifikasi pembayaran.'))
    case 'approve': {
      const reference = action.reference.trim().toUpperCase()
      if (!reference) return fail('Isi nomor rujukan dari mutasi QRIS.')
      if (orders.some((item) => item.reference === reference)) return fail('Nomor rujukan ini sudah dipakai pesanan lain.')
      return save({ status: 'approved', reference }, system('Admin menyetujui pembayaran. Tombol Render sudah terbuka.'))
    }
    case 'reject': {
      const reason = action.reason.trim()
      if (!reason) return fail('Tulis alasan penolakannya.')
      return save({ status: 'rejected', rejection: reason }, system(`Admin menolak pembayaran: ${reason}`))
    }
    case 'render':
      return save({ status: 'rendering' }, system('Render dimulai.'))
    case 'finish':
      return save({ status: 'done' }, system('Render selesai.'))
    case 'message': {
      const text = action.text.trim()
      if (!text) return fail('Pesannya masih kosong.')
      if (text.length > MESSAGE_MAX) return fail(`Pesan paling panjang ${MESSAGE_MAX} huruf.`)
      return save({}, { from: action.from, text })
    }
  }
}

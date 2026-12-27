import assert from 'node:assert/strict'
import { test } from 'node:test'
import { applyAction, canRender, type Action, type Order, type Status } from '../src/orders/orders.ts'

const order = (change: Partial<Order> = {}): Order => ({
  id: 'A', customer: 'Uji', templateId: 'poster-lirik', price: 20_000, photos: ['1', '2'],
  status: 'draft', messages: [], updatedAt: 0, ...change,
})
const run = (start: Order[], ...actions: Action[]) =>
  actions.reduce((orders, action) => {
    const result = applyAction(orders, 'A', action, 1)
    assert.equal(result.error, undefined)
    return result.orders
  }, start)
const refused = (orders: Order[], action: Action) => {
  const result = applyAction(orders, 'A', action, 1)
  assert.ok(result.error)
  assert.equal(result.orders, orders)
}

test('dari draf sampai selesai', () => {
  const approved = run([order()], { type: 'submit' }, { type: 'approve', reference: ' ab1 ' })
  assert.equal(approved[0].reference, 'AB1')
  assert.ok(canRender(approved[0]))
  assert.equal(run(approved, { type: 'render' }, { type: 'finish' })[0].status, 'done')
})

test('render ditolak selain dari status disetujui', () => {
  const others: Status[] = ['draft', 'awaiting_review', 'rejected', 'rendering', 'done']
  for (const status of others) {
    refused([order({ status })], { type: 'render' })
    assert.equal(canRender(order({ status })), false)
  }
})

test('pembayaran tidak bisa diajukan kalau fotonya belum lengkap', () => {
  refused([order({ photos: ['1', undefined] })], { type: 'submit' })
})

test('foto terkunci setelah diajukan', () => {
  refused(run([order()], { type: 'submit' }), { type: 'photos', photos: [] })
})

test('satu nomor rujukan hanya untuk satu pesanan', () => {
  const orders = [order({ status: 'awaiting_review' }), order({ id: 'B', status: 'done', reference: 'AB1' })]
  refused(orders, { type: 'approve', reference: 'ab1' })
  refused(orders, { type: 'approve', reference: ' ' })
})

test('penolakan butuh alasan dan bisa diajukan ulang', () => {
  const waiting = run([order()], { type: 'submit' })
  refused(waiting, { type: 'reject', reason: '' })
  const again = run(waiting, { type: 'reject', reason: 'Jumlahnya kurang' }, { type: 'submit' })
  assert.equal(again[0].status, 'awaiting_review')
  assert.equal(again[0].rejection, undefined)
})

test('pesan tidak mengubah status', () => {
  const [after] = run([order({ status: 'awaiting_review' })], { type: 'message', from: 'user', text: 'sudah lunas' })
  assert.equal(after.status, 'awaiting_review')
  refused([order()], { type: 'message', from: 'user', text: 'a'.repeat(501) })
})

test('chat tidak mengubah waktu pengajuan', () => {
  const submitted = applyAction([order()], 'A', { type: 'submit' }, 10).orders
  const [after] = applyAction(submitted, 'A', { type: 'message', from: 'user', text: 'Halo' }, 99).orders
  assert.equal(after.submittedAt, 10)
  assert.equal(after.updatedAt, 99)
})

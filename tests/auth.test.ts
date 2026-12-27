import assert from 'node:assert/strict'
import { test } from 'node:test'
import { validate } from '../src/auth/validate.ts'

const account = { name: 'Uji', email: 'uji@contoh.test', password: 'delapan8' }

test('isian yang benar diterima', () => {
  assert.deepEqual(validate('daftar', account), {})
  assert.deepEqual(validate('masuk', { ...account, name: '' }), {})
})

test('isian kosong ditolak satu per satu', () => {
  const empty = { name: ' ', email: ' ', password: '' }
  assert.deepEqual(Object.keys(validate('daftar', empty)), ['name', 'email', 'password'])
  assert.deepEqual(Object.keys(validate('masuk', empty)), ['email', 'password'])
})

test('email harus lengkap dan kata sandi baru minimal delapan huruf', () => {
  for (const email of ['uji', 'uji@contoh', 'uji @contoh.test']) assert.ok(validate('masuk', { ...account, email }).email)
  assert.ok(validate('daftar', { ...account, password: 'tujuh77' }).password)
  assert.equal(validate('masuk', { ...account, password: 'tujuh77' }).password, undefined)
})

import assert from 'node:assert/strict'
import { test } from 'node:test'
import { lineLooks } from '../src/video/natal-sunyi/config.ts'
import { TEMPLATE_SAMPLES, type Sample } from '../src/video/samples.ts'

test('tiap slot foto punya baris lirik yang menampilkannya', () => {
  for (const [id, sample] of Object.entries<Sample>(TEMPLATE_SAMPLES)) {
    if (sample.kind !== 'natal') continue
    const looks = lineLooks(sample.lyrics.map((text, from) => ({ text, from })))
    assert.deepEqual(looks, ['awal', 'huruf', 'pohon', 'reff', 'reff', 'jendela', 'huruf', 'jalanan', 'penutup'], id)
  }
})

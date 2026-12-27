import foto1 from '../assets/album/foto-1.webp'
import foto2 from '../assets/album/foto-2.webp'
import foto3 from '../assets/album/foto-3.webp'
import foto4 from '../assets/album/foto-4.webp'
import foto5 from '../assets/album/foto-5.webp'
import foto6 from '../assets/album/foto-6.webp'
import foto7 from '../assets/album/foto-7.webp'
import { ALBUM_SECONDS, type AlbumConfig } from '../video/album-kenangan/config'
import { NATAL_LINE_SECONDS, NATAL_START, NATAL_TAIL, type NatalConfig } from '../video/natal-sunyi/config'
import { LINE_SECONDS, type PosterConfig } from '../video/poster-lirik/config'
import { TEMPLATE_SAMPLES, type Sample, type TemplateId } from '../video/samples'

/** Isi video contoh. cues: detik saat tiap foto sudah tampil utuh, urut seperti slot di katalog. */
export type Scene = { seconds: number; cues: number[] } & (
  | { kind: 'poster'; props: PosterConfig }
  | { kind: 'natal'; props: NatalConfig }
  | { kind: 'album'; props: AlbumConfig }
)

export const SAMPLES = [foto1, foto2, foto3, foto4, foto5, foto6, foto7]
const timed = (lines: string[], start: number, gap: number) => lines.map((text, i) => ({ text, from: start + i * gap }))

/** Slot yang belum diisi memakai gambar contoh. */
export function buildScene(id: TemplateId, photos: (string | undefined)[]): Scene {
  const sample: Sample = TEMPLATE_SAMPLES[id]
  const filled = SAMPLES.map((_, i) => photos[i] ?? SAMPLES[(i + (sample.shift ?? 0)) % SAMPLES.length])

  if (sample.kind === 'poster') {
    const { kind, light, dark, lyrics } = sample
    const lines = timed(lyrics, 0, LINE_SECONDS)
    const props = { light, dark, lines, photos: filled.slice(0, lines.length) }
    return { kind, props, seconds: lines.length * LINE_SECONDS, cues: lines.map(({ from }) => from + LINE_SECONDS * 0.8) }
  }
  if (sample.kind === 'natal') {
    const { kind, title, credit, main, lyrics, drawn } = sample
    const [pohon, jendela, jalanan] = drawn ? photos : filled
    const lines = timed(lyrics, NATAL_START, NATAL_LINE_SECONDS)
    const props = { title, credit, main, lines, photos: { pohon, jendela, jalanan } }
    // Baris ke-3, 6, dan 8 yang menampilkan foto. Dijaga oleh tests/samples.test.ts.
    const cues = [2, 5, 7].map((i) => lines[i].from + 1.4)
    return { kind, props, seconds: NATAL_START + lines.length * NATAL_LINE_SECONDS + NATAL_TAIL, cues }
  }
  const { kind, title, date, captions, message, sender, thread, paper } = sample
  const props = { title, date, captions, message, sender, thread, paper, photos: filled }
  return { kind, props, seconds: ALBUM_SECONDS, cues: [2.4, 5, 7.6, 9.4, 11.3, 12, 13] }
}

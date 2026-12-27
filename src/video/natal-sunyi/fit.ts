import { measureText } from '@remotion/layout-utils'

export type Word = { word: string; index: number }
export type Face = { fontFamily: string; leading: number; italic?: boolean; upper?: boolean; star?: boolean }
export type Row = { row: Word[]; size: number; face: Face }

export const SERIF: Face = { fontFamily: 'Vollkorn', leading: 1.02 }
export const ITALIC: Face = { ...SERIF, italic: true }
export const HEAVY: Face = { fontFamily: 'League Gothic', leading: 0.92, upper: true }

export const show = (word: string, face: Face) => (face.upper ? word.toUpperCase() : word)

const widthAt100 = (words: Word[], face: Face) => measureText({
  text: words.map(({ word }) => show(word, face)).join(' '),
  fontFamily: face.fontFamily, fontWeight: 400, fontSize: 100,
  additionalStyles: { fontStyle: face.italic ? 'italic' : 'normal' },
}).width

/** Memotong kata menjadi baris-baris berukuran sama, sebesar mungkin di dalam bidangnya. */
export function fit(words: Word[], face: Face, width: number, height: number, max: number): Row[] {
  let best: { size: number; rows: Word[][] } = { size: 0, rows: [] }
  const sizes = words.map((word) => widthAt100([word], face))
  const space = 24
  const whole = sizes.reduce((a, b) => a + b + space, -space)
  for (let count = 1; count <= words.length; count++) {
    // Lebar sasaran dinaikkan sedikit demi sedikit sampai semua kata muat.
    for (let limit = Math.max(whole / count, ...sizes); ; limit *= 1.04) {
      const rows: Word[][] = [[]]
      let used = 0
      words.forEach((word, i) => {
        if (rows[rows.length - 1].length && used + space + sizes[i] > limit) { rows.push([]); used = 0 }
        used += (rows[rows.length - 1].length ? space : 0) + sizes[i]
        rows[rows.length - 1].push(word)
      })
      if (rows.length > count) continue
      const widest = Math.max(...rows.map((row) => widthAt100(row, face)))
      const size = Math.min(max, (width / widest) * 100, height / (rows.length * face.leading))
      if (size > best.size) best = { size, rows }
      break
    }
  }
  return best.rows.map((row) => ({ row, size: best.size, face }))
}

const PLAIN = new Set('yang dan dengan untuk about that this with have your they what when masih tetap sudah'.split(' '))

/** Reff: satu kata terpenting dibuat tebal selebar layar, kata lain serif miring di atas dan bawahnya. */
export function reffRows(words: Word[], width: number): Row[] {
  const weight = ({ word }: Word) => (PLAIN.has(word.toLowerCase()) ? 0 : word.replace(/[^\p{L}]/gu, '').length)
  const star = words.reduce((a, b) => (weight(b) >= weight(a) ? b : a))
  const part = (list: Word[]) => (list.length ? fit(list, ITALIC, width, 460, 190) : [])
  return [
    ...part(words.slice(0, star.index)),
    ...fit([star], { ...HEAVY, star: true }, width, 520, 520),
    ...part(words.slice(star.index + 1)),
  ]
}

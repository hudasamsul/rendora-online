import { fitText } from '@remotion/layout-utils'

export const FONT = 'League Gothic'
export const LEADING = 0.86 // huruf kapital saja, jadi baris bisa dirapatkan

type Word = { word: string; index: number }
export type Row = { words: Word[]; size: number }

function breakRows(words: string[], limit: number): Word[][] {
  const rows: Word[][] = []
  let length = Infinity
  words.forEach((word, index) => {
    if (length + 1 + word.length > limit) {
      rows.push([])
      length = -1
    }
    rows[rows.length - 1].push({ word, index })
    length += 1 + word.length
  })
  return rows
}

/** Dari semua cara memotong baris, dipilih yang hurufnya paling banyak mengisi poster. */
export function layoutRows(text: string, width: number, height: number): Row[] {
  const words = text.toUpperCase().trim().split(/\s+/)
  const longest = Math.max(...words.map((word) => word.length))
  let best: { area: number; rows: Row[] } = { area: 0, rows: [] }
  for (let limit = longest; limit <= words.join(' ').length; limit++) {
    const rows = breakRows(words, limit).map((row) => {
      const line = row.map((item) => item.word).join(' ')
      const { fontSize } = fitText({ text: line, withinWidth: width, fontFamily: FONT, fontWeight: 400 })
      return { words: row, size: Math.min(640, fontSize), chars: line.length }
    })
    const scale = Math.min(1, height / rows.reduce((sum, row) => sum + row.size * LEADING, 0))
    const area = rows.reduce((sum, row) => sum + row.chars * (row.size * scale) ** 2, 0)
    if (area > best.area) best = { area, rows: rows.map((row) => ({ words: row.words, size: row.size * scale })) }
  }
  return best.rows
}

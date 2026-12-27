/**
 * Waktu mulai tiap kata dalam detik sejak awal baris. Kata panjang mendapat waktu lebih lama.
 */
export function wordStarts(text: string, gapSec: number, share = 0.7): number[] {
  const words = text.trim().split(/\s+/)
  const span = Math.min(gapSec * share, words.length * 0.5)
  const weights = words.map((word) => word.length + 2)
  const sum = weights.reduce((a, b) => a + b, 0)
  let used = 0
  return weights.map((weight) => {
    const start = (used / sum) * span
    used += weight
    return start
  })
}

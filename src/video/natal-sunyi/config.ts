export type PhotoLook = 'pohon' | 'jendela' | 'jalanan'
export type Look = PhotoLook | 'awal' | 'huruf' | 'reff' | 'penutup'
export type NatalLine = { text: string; from: number }
export type NatalConfig = {
  title: string
  credit: string
  /** Warna latar reff dan huruf di layar putih. Harus gelap. */
  main: string
  lines: NatalLine[]
  /** Slot yang kosong memakai gambar bawaan. */
  photos?: Partial<Record<PhotoLook, string>>
}

export const NATAL_START = 2.6 // jeda untuk judul sebelum baris pertama
export const NATAL_LINE_SECONDS = 2.8
export const NATAL_TAIL = 0.6

const KEYWORDS: Record<PhotoLook, string[]> = {
  pohon: 'christmas xmas tree lights light gift gifts bells santa natal pohon lampu kado lonceng hangat'.split(' '),
  jendela: 'miss missing alone lonely without gone remember wait waiting window snow cold rindu kangen sendiri sepi tanpa hilang lupa menunggu jendela salju dingin'.split(' '),
  jalanan: 'street streets road way home far miles walk walking city town jalan jalanan pulang rumah jauh kota langkah'.split(' '),
}
const PHOTO_LOOKS = Object.keys(KEYWORDS) as PhotoLook[]

const bare = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' ').trim()

/** Baris pertama dan terakhir, lalu baris berulang (reff), lalu foto menurut kata. Dua foto tidak pernah berurutan. */
export function lineLooks(lines: NatalLine[]): Look[] {
  const texts = lines.map((line) => bare(line.text))
  const looks: Look[] = []
  texts.forEach((text, i) => {
    const words = text.split(' ')
    const photo = PHOTO_LOOKS.find((look) => KEYWORDS[look].some((word) => words.includes(word)))
    const photoBefore = PHOTO_LOOKS.some((look) => look === looks[i - 1])
    if (i === texts.length - 1) looks.push('penutup')
    else if (i === 0) looks.push('awal')
    else if (texts.filter((other) => other === text).length > 1) looks.push('reff')
    else looks.push(photo && !photoBefore ? photo : 'huruf')
  })
  return looks
}

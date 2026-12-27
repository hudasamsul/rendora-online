import albumKenangan from '../assets/template/album-kenangan.webp'
import catatanJalan from '../assets/template/catatan-jalan.webp'
import diBawahLampu from '../assets/template/di-bawah-lampu.webp'
import hariJanji from '../assets/template/hari-janji.webp'
import iramaPagi from '../assets/template/irama-pagi.webp'
import jalanJauh from '../assets/template/jalan-jauh.webp'
import kotaMalam from '../assets/template/kota-malam.webp'
import malamCemara from '../assets/template/malam-cemara.webp'
import mejaNatal from '../assets/template/meja-natal.webp'
import natalSunyi from '../assets/template/natal-sunyi.webp'
import posterLirik from '../assets/template/poster-lirik.webp'
import rinduPulang from '../assets/template/rindu-pulang.webp'
import satuLilinLagi from '../assets/template/satu-lilin-lagi.webp'
import setahunTumbuh from '../assets/template/setahun-tumbuh.webp'
import tiupLilin from '../assets/template/tiup-lilin.webp'
import { TEMPLATE_SAMPLES, type Sample, type TemplateId } from '../video/samples'

export type { TemplateId }
export type Theme = 'Musik' | 'Natal' | 'Kenangan' | 'Pernikahan' | 'Ulang tahun' | 'Perjalanan'

export type Template = {
  id: TemplateId
  name: string
  theme: Theme
  /** Rupiah untuk satu video. */
  price: number
  use: string
  about: string
  cover: string
  /** Bagian sampul yang terlihat di kotak pilihan. */
  focus: string
  /** Nama tiap tempat foto, urut seperti di video. Hanya ini yang diisi pengguna. */
  slots: string[]
}

const numbered = (count: number) => Array.from({ length: count }, (_, i) => `Foto ${i + 1}`)

/** Yang sama untuk semua template dari satu jenis video. */
const KINDS: Record<Sample['kind'], Pick<Template, 'about' | 'focus' | 'slots'>> = {
  poster: {
    about: 'Separuh layar untuk fotomu, separuhnya lirik sebesar poster. Letak dan warnanya bertukar tiap baris.',
    focus: 'object-[50%_10%]', slots: numbered(3),
  },
  natal: {
    about: 'Reff muncul kata per kata. Fotomu lewat di tiga baris lirik, lalu lampunya padam satu per satu.',
    focus: 'object-[50%_8%]', slots: numbered(3),
  },
  album: {
    about: 'Fotomu dicetak di atas kertas dan disambung satu benang. Tulisannya sedikit, ceritanya di foto.',
    focus: 'object-[50%_33%]', slots: numbered(7),
  },
}

const template = (id: TemplateId, name: string, theme: Theme, price: number, cover: string, use: string, slots?: string[]): Template => {
  const kind = KINDS[TEMPLATE_SAMPLES[id].kind]
  return { id, name, theme, price, cover, use, ...kind, slots: slots ?? kind.slots }
}

// TODO: selain Poster Lirik, Natal Sunyi, dan Album Kenangan, semuanya data contoh untuk mengisi katalog.
export const TEMPLATES: Template[] = [
  template('poster-lirik', 'Poster Lirik', 'Musik', 20_000, posterLirik, 'Lagu cepat dan reff yang diulang'),
  template('natal-sunyi', 'Natal Sunyi', 'Natal', 25_000, natalSunyi, 'Lagu rindu di akhir tahun', ['Pohon', 'Jendela', 'Jalan']),
  template('album-kenangan', 'Album Kenangan', 'Kenangan', 30_000, albumKenangan, 'Kilas balik satu tahun'),
  template('di-bawah-lampu', 'Di Bawah Lampu', 'Pernikahan', 25_000, diBawahLampu, 'Lagu pertama di pesta pernikahan'),
  template('irama-pagi', 'Irama Pagi', 'Musik', 20_000, iramaPagi, 'Lagu ringan untuk pagi hari'),
  template('catatan-jalan', 'Catatan Jalan', 'Perjalanan', 30_000, catatanJalan, 'Cerita liburan beberapa hari'),
  template('satu-lilin-lagi', 'Satu Lilin Lagi', 'Ulang tahun', 25_000, satuLilinLagi, 'Ucapan untuk orang dekat'),
  template('hari-janji', 'Hari Janji', 'Pernikahan', 30_000, hariJanji, 'Rangkuman hari pernikahan'),
  template('kota-malam', 'Kota Malam', 'Musik', 20_000, kotaMalam, 'Lagu akustik di malam hari'),
  template('rindu-pulang', 'Rindu Pulang', 'Kenangan', 25_000, rinduPulang, 'Lagu untuk keluarga di rumah'),
  template('tiup-lilin', 'Tiup Lilin', 'Ulang tahun', 20_000, tiupLilin, 'Ucapan singkat yang ramai'),
  template('meja-natal', 'Meja Natal', 'Natal', 30_000, mejaNatal, 'Foto kumpul keluarga saat Natal'),
  template('jalan-jauh', 'Jalan Jauh', 'Perjalanan', 20_000, jalanJauh, 'Potongan singkat dari perjalanan'),
  template('malam-cemara', 'Malam Cemara', 'Natal', 25_000, malamCemara, 'Lagu Natal bertempo pelan'),
  template('setahun-tumbuh', 'Setahun Tumbuh', 'Ulang tahun', 30_000, setahunTumbuh, 'Ulang tahun pertama anak'),
]

/** Hanya tema yang punya template, jadi saringan tidak pernah kosong. */
export const THEMES = [...new Set(TEMPLATES.map(({ theme }) => theme))]

/** TODO: ubah ke false setelah harga di atas ditetapkan pemilik layanan. */
export const SAMPLE_PRICES = true
const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })
export const priceText = ({ price }: { price: number }) => rupiah.format(price)
export const priceLabel = (item: { price: number }) => priceText(item) + (SAMPLE_PRICES ? ' (contoh)' : '')

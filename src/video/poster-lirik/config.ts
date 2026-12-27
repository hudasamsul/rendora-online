export type PosterLine = { text: string; from: number }
export type PosterConfig = {
  lines: PosterLine[]
  /** Satu foto per baris. Baris tanpa foto memenuhi layar dengan huruf. */
  photos: string[]
  light: string
  dark: string
}

export const POSTER = { width: 1080, height: 1920, fps: 60 }
export const LINE_SECONDS = 2.4

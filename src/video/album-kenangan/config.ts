export type AlbumConfig = {
  title: string
  date: string
  captions: [string, string, string]
  message: string
  sender: string
  /** Tujuh alamat foto, urut dari pembuka. */
  photos: string[]
  thread: string
  paper: string
}

export const ALBUM_SECONDS = 19

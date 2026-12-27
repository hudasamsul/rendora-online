export const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const MAX_SIDE = 1600

/** Mengecilkan foto di perangkat pengguna. Foto ponsel yang besar membuat videonya tersendat. */
export async function readPhoto(file: File): Promise<string | null> {
  if (!PHOTO_TYPES.includes(file.type)) return null
  try {
    const bitmap = await createImageBitmap(file)
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(bitmap.width * scale))
    canvas.height = Math.max(1, Math.round(bitmap.height * scale))
    canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    bitmap.close()
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/webp', 0.9))
    return blob && URL.createObjectURL(blob)
  } catch {
    return null // berkasnya rusak atau bukan gambar
  }
}

export type Photos = (string | undefined)[]

export const releasePhotos = (photos: Photos) => photos.forEach((url) => url && URL.revokeObjectURL(url))

/** Mengisi slot mulai dari `at`, dan melepas foto lama yang tergantikan. */
export function placePhotos(photos: Photos, count: number, urls: string[], at: number): Photos {
  releasePhotos(photos.slice(at, at + urls.length))
  return Array.from({ length: count }, (_, i) => urls[i - at] ?? photos[i])
}

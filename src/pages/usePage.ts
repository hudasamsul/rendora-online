import { useEffect } from 'react'

/** Judul tab dan posisi gulir untuk tiap halaman. */
export function usePage(title: string) {
  useEffect(() => {
    document.title = title
    if (!location.hash) window.scrollTo(0, 0)
  }, [title])
}

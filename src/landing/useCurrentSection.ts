import { useEffect, useState } from 'react'
import { NAV } from './nav'

/** Alamat bagian halaman yang sedang melewati sepertiga atas layar. */
export function useCurrentSection() {
  const [current, setCurrent] = useState(NAV[0].to as string)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const entry = entries.find(({ isIntersecting }) => isIntersecting)
      if (entry) setCurrent(`#${entry.target.id}`)
    }, { rootMargin: '-33% 0px -66% 0px' })
    for (const { to } of NAV) {
      const section = document.querySelector(to)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])
  return current
}

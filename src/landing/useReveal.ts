import { useEffect, useRef } from 'react'

/** Memberi tanda data-shown sekali, saat elemennya mulai terlihat. Geraknya sendiri ada di index.css. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const target = ref.current
    if (!target) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      target.dataset.shown = ''
      observer.disconnect()
    }, { rootMargin: '0px 0px -12% 0px' })
    observer.observe(target)
    return () => observer.disconnect()
  }, [])
  return ref
}

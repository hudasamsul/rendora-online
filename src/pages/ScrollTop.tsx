import { useEffect, useState } from 'react'

/** Tombol kembali ke atas. Muncul setelah halaman digulir hampir satu layar. */
export function ScrollTop({ className }: { className: string }) {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const follow = () => setShown(window.scrollY > window.innerHeight * 0.8)
    follow()
    window.addEventListener('scroll', follow, { passive: true })
    return () => window.removeEventListener('scroll', follow)
  }, [])

  // #top adalah alamat bawaan browser untuk bagian paling atas halaman, jadi fokus keyboard ikut pindah ke sana.
  return (
    <a
      href="#top" aria-label="Kembali ke atas"
      className={`fixed right-3 z-10 flex size-12 items-center justify-center rounded-full border border-cream/25 bg-ink text-cream transition-[opacity,translate,visibility,background-color] duration-200 hover:bg-pine active:bg-stone motion-reduce:transition-none sm:right-6 ${shown ? '' : 'invisible translate-y-3 opacity-0'} ${className}`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V4M5 11l7-7 7 7" /></svg>
    </a>
  )
}

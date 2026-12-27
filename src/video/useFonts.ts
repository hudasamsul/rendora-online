import { useEffect, useState } from 'react'
import { continueRender, delayRender } from 'remotion'

/** Menahan render sampai hurufnya siap, supaya ukuran kata dihitung dengan huruf yang benar. */
export function useFonts(fonts: readonly string[]) {
  const [handle] = useState(() => delayRender('Memuat huruf'))
  const [ready, setReady] = useState(false)
  useEffect(() => {
    Promise.all(fonts.map((font) => document.fonts.load(font))).finally(() => {
      setReady(true)
      continueRender(handle)
    })
  }, [fonts, handle])
  return ready
}

import { useSyncExternalStore } from 'react'

// TODO: ganti dengan sesi dari server (docs/keputusan/0002). Ini hanya hidup di memori, dan kata sandi tidak pernah disimpan.
export type Session = { name: string; email: string }

let session: Session | null = null
const listeners = new Set<() => void>()

function save(next: Session | null) {
  session = next
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export const signIn = (next: Session) => save(next)
export const signOut = () => save(null)
export const useSession = () => useSyncExternalStore(subscribe, () => session)

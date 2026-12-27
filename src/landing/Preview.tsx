import { Suspense, lazy, useMemo } from 'react'
import type { Template } from './catalog'
import type { Photos } from './photo'
import { buildScene } from './scene'
import type { Cue } from './Stage'
import { StageBoundary } from './StageBoundary'

const Stage = lazy(() => import('./Stage'))

/** Video template dengan foto pengguna. Dipakai di modal, halaman pesanan, dan halaman admin. */
export function Preview({ template: { id, cover }, photos, cue = null }: { template: Template; photos: Photos; cue?: Cue | null }) {
  const scene = useMemo(() => buildScene(id, photos), [id, photos])
  return (
    <StageBoundary>
      <Suspense fallback={
        <>
          <img src={cover} alt="" width="540" height="960" className="aspect-9/16 w-full rounded-card object-cover opacity-40" />
          <p className="mt-3 flex h-11 items-center">Menyiapkan video</p>
        </>
      }>
        <Stage scene={scene} cue={cue} />
      </Suspense>
    </StageBoundary>
  )
}

import { Player, type PlayerRef } from '@remotion/player'
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { AlbumKenangan } from '../video/album-kenangan/AlbumKenangan'
import { NatalSunyi } from '../video/natal-sunyi/NatalSunyi'
import { POSTER } from '../video/poster-lirik/config'
import { PosterLirik } from '../video/poster-lirik/PosterLirik'
import type { Scene } from './scene'

/** Slot foto yang baru diisi. Objek baru tiap kali, supaya videonya ikut pindah. */
export type Cue = { slot: number }

const RESUME_AFTER_MS = 1500
const toFrame = (seconds: number) => Math.round(seconds * POSTER.fps)
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

function Show({ scene }: { scene: Scene }) {
  if (scene.kind === 'poster') return <PosterLirik {...scene.props} />
  if (scene.kind === 'natal') return <NatalSunyi {...scene.props} />
  return <AlbumKenangan {...scene.props} />
}

type ControlsProps = { player: RefObject<PlayerRef | null>; start: number; seconds: number; playing: boolean; onToggle: () => void }

function Controls({ player, start, seconds, playing, onToggle }: ControlsProps) {
  const [now, setNow] = useState(start)
  useEffect(() => {
    const target = player.current
    if (!target) return
    // Dibulatkan ke sepersepuluh detik, supaya tidak digambar ulang tiap frame.
    const follow = ({ detail }: { detail: { frame: number } }) => setNow(Math.floor((detail.frame / POSTER.fps) * 10) / 10)
    target.addEventListener('frameupdate', follow)
    return () => target.removeEventListener('frameupdate', follow)
  }, [player])

  return (
    <div className="mt-3 flex items-center gap-3">
      <button type="button" onClick={onToggle} className="btn-pine w-20 px-0">{playing ? 'Jeda' : 'Putar'}</button>
      <input
        type="range" aria-label="Posisi video" aria-valuetext={`${clock(now)} dari ${clock(seconds)}`}
        min={0} max={seconds} step={0.1} value={Math.min(now, seconds)}
        onChange={(e) => player.current?.seekTo(toFrame(Number(e.target.value)))}
        className="h-11 min-w-0 grow cursor-pointer accent-pine"
      />
      <span className="text-base whitespace-nowrap tabular-nums">{clock(now)} / {clock(seconds)}</span>
    </div>
  )
}

export default function Stage({ scene, cue }: { scene: Scene; cue: Cue | null }) {
  const player = useRef<PlayerRef>(null)
  const frame = useRef<HTMLDivElement>(null)
  const [still] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [start] = useState(still ? scene.cues[0] : 0)
  const [playing, setPlaying] = useState(!still)
  const [visible, setVisible] = useState(false)
  const [settled, setSettled] = useState<Cue | null>(cue)
  const inputProps = useMemo(() => ({ scene }), [scene])
  const { seconds, cues } = scene
  const target = useRef({ cues, playing })
  useEffect(() => { target.current = { cues, playing } })

  // Berhenti di luar layar, supaya halaman tetap ringan.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    if (frame.current) observer.observe(frame.current)
    return () => observer.disconnect()
  }, [])

  // Tampilkan foto yang baru dipilih sebentar, lalu videonya jalan lagi dari situ.
  useEffect(() => {
    if (!cue || cue === settled) return
    const at = target.current.cues
    player.current?.seekTo(toFrame(at[Math.min(cue.slot, at.length - 1)]))
    const timer = setTimeout(() => setSettled(cue), RESUME_AFTER_MS)
    return () => clearTimeout(timer)
  }, [cue, settled])

  const running = playing && visible && cue === settled
  useEffect(() => {
    if (running) player.current?.play()
    else player.current?.pause()
  }, [running])

  return (
    <div ref={frame}>
      <div className="overflow-hidden rounded-card">
        <Player
          ref={player} component={Show} inputProps={inputProps} durationInFrames={toFrame(seconds)} fps={POSTER.fps}
          compositionWidth={POSTER.width} compositionHeight={POSTER.height} loop
          initialFrame={toFrame(start)} style={{ width: '100%', aspectRatio: '9 / 16' }}
        />
      </div>
      <Controls player={player} start={start} seconds={seconds} playing={playing} onToggle={() => setPlaying(!playing)} />
    </div>
  )
}

import { useMemo, type CSSProperties } from 'react'
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion'
import '@fontsource/league-gothic/400.css'
import '@fontsource/vollkorn/400.css'
import '@fontsource/vollkorn/400-italic.css'
import { useFonts } from '../useFonts'
import { wordStarts } from '../words'
import { lineLooks, type Look, type NatalConfig, type PhotoLook } from './config'
import { HEAVY, ITALIC, SERIF, fit, reffRows, show, type Word } from './fit'
import { Picture } from './Pictures'

const FONTS = ['40px Vollkorn', 'italic 40px Vollkorn', '40px "League Gothic"']
const MAIN = 'var(--natal-main)' // warna utama template, diisi di bingkai terluar
const BLACK = '#0d0a0a'
const WHITE = '#f8f6f3'
const YELLOW = '#f2b84b'
const WIDTH = 900
const ENTER = 0.7 // lama pergantian antarbaris
const PHOTO_MAX = 3.4 // foto hanya lewat, lalu layar kembali ke huruf

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const settle = Easing.bezier(0.16, 1, 0.3, 1)
const swing = Easing.bezier(0.76, 0, 0.24, 1)
const ramp = (time: number, from: number, to: number, easing: (t: number) => number = settle) =>
  interpolate(time, [from, to], [0, 1], { ...clamp, easing })

type Box = { left: number; top: number; width: number; height: number }

// Warna latar dan letak tulisan. Foto dan tulisan menempati bidang yang berbeda.
const LOOKS: Record<Look, { bg: string; ink: string; top: number; height: number }> = {
  awal: { bg: BLACK, ink: WHITE, top: 330, height: 1260 },
  huruf: { bg: WHITE, ink: MAIN, top: 330, height: 1260 },
  reff: { bg: MAIN, ink: WHITE, top: 330, height: 1260 },
  penutup: { bg: BLACK, ink: WHITE, top: 520, height: 880 },
  pohon: { bg: BLACK, ink: WHITE, top: 1270, height: 400 },
  jendela: { bg: BLACK, ink: WHITE, top: 1320, height: 360 },
  jalanan: { bg: BLACK, ink: WHITE, top: 230, height: 400 },
}
const PHOTOS: Record<PhotoLook, Box> = {
  pohon: { left: 0, top: 0, width: 1080, height: 1200 },
  jendela: { left: 120, top: 250, width: 840, height: 1000 },
  jalanan: { left: 0, top: 700, width: 1080, height: 1220 },
}
const isPhoto = (look: Look): look is PhotoLook => look in PHOTOS

type SceneData = { text: string; credit?: string; look: Look; from: number; until: number; starts: number[] }

function layout(look: Look, words: Word[]) {
  const { height } = LOOKS[look]
  if (look === 'reff') return reffRows(words, WIDTH)
  if (look === 'huruf') return fit(words, HEAVY, WIDTH, height, 460)
  if (look === 'penutup') return fit(words, ITALIC, WIDTH, height, 210)
  return fit(words, SERIF, WIDTH, height, isPhoto(look) ? 150 : 330)
}

function LyricWord({ text, look, at, time, ink }: { text: string; look: Look; at: number; time: number; ink: string }) {
  if (look === 'huruf') {
    // Garis luar menunggu, lalu terisi tepat saat katanya dinyanyikan.
    const fill = ramp(time, at - 0.05, at + 0.3, Easing.out(Easing.quad))
    return (
      <span className="relative inline-block text-transparent" style={{ WebkitTextStroke: `4px ${ink}` }}>
        {text}
        <span className="absolute top-0 left-0" style={{ color: ink, clipPath: `inset(-10% ${(1 - fill) * 104 - 4}% -10% -4%)` }}>{text}</span>
      </span>
    )
  }
  const reff = look === 'reff'
  const t = ramp(time, at - 0.07, at + (reff ? 0.4 : 0.65))
  const blur = (1 - t) * (reff ? 10 : 20)
  return (
    <span
      className="inline-block"
      style={{
        opacity: Math.min(1, t * 1.6), filter: t && blur > 0.15 ? `blur(${blur}px)` : undefined,
        transform: reff ? `translateY(${(1 - t) * 46}px) scale(${0.86 + 0.14 * t})` : `scale(${1.1 - 0.1 * t})`,
      }}
    >
      {text}
    </span>
  )
}

function Lyric({ look, text, starts, time, style }: Pick<SceneData, 'look' | 'text' | 'starts'> & { time: number; style: CSSProperties }) {
  const rows = useMemo(() => layout(look, text.split(/\s+/).map((word, index) => ({ word, index }))), [look, text])
  const { ink, top, height } = LOOKS[look]
  return (
    <div className="absolute left-0 flex w-[1080px] flex-col items-center justify-center" style={{ top, height, ...style }}>
      {rows.map(({ row, size, face }, i) => (
        <div
          key={i} className="whitespace-pre"
          style={{
            fontFamily: face.fontFamily, fontStyle: face.italic ? 'italic' : 'normal', fontWeight: 400, fontSize: size,
            lineHeight: face.leading, color: face.star ? YELLOW : ink, margin: face.star ? '14px 0' : 0,
          }}
        >
          {row.map(({ word, index }, n) => (
            <span key={index}>
              <LyricWord text={show(word, face)} look={look} at={starts[index]} time={time} ink={ink} />
              {n < row.length - 1 ? ' ' : ''}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

/** Topeng tiap foto: lampu yang membesar, empat kaca yang terbuka, dan jalan yang naik. */
function Photo({ look, src, time, hold }: { look: PhotoLook; src?: string; time: number; hold: number }) {
  const { left, top, width, height } = PHOTOS[look]
  const open = ramp(time, -0.25, 0.75, swing) * (1 - ramp(time, hold - 0.55, hold, swing))
  if (!open) return null
  const zoom = 1.2 - 0.12 * ramp(time, -0.25, 1.4) + Math.max(0, time) * 0.012
  const picture = (
    <div style={{ width, height, transform: `scale(${zoom}) rotate(${(1 - ramp(time, -0.25, 1.6)) * -2.5}deg)` }}>
      <Picture look={look} src={src} time={Math.max(0, time) + 3} />
    </div>
  )
  if (look === 'jendela') {
    const gap = 22
    const w = (width - gap) / 2
    const h = (height - gap) / 2
    return [0, 1, 2, 3].map((i) => {
      const x = (i % 2) * (w + gap)
      const y = Math.floor(i / 2) * (h + gap)
      const pane = Math.min(1, Math.max(0, open * 1.6 - i * 0.2))
      return (
        <div key={i} className="absolute overflow-hidden" style={{ left: left + x, top: top + y, width: w, height: h, clipPath: `inset(${(1 - pane) * 50}% 0)` }}>
          <div className="absolute" style={{ left: -x, top: -y }}>{picture}</div>
        </div>
      )
    })
  }
  const clipPath = look === 'pohon' ? `circle(${open * 78}% at 50% 48%)` : `inset(${(1 - open) * 100}% 0 0 0)`
  return <div className="absolute overflow-hidden" style={{ left, top, width, height, clipPath }}>{picture}</div>
}

/** Untaian lampu di atas layar. Satu lampu padam tiap satu baris selesai, dan semuanya gelap di akhir. */
function Bulbs({ count, lit, wire }: { count: number; lit: number; wire: string }) {
  const shown = Math.min(count, 12)
  return (
    <svg width="1080" height="260" className="absolute top-0 left-0 max-w-none">
      <defs>
        <radialGradient id="pijar">
          <stop offset="0" stopColor={YELLOW} stopOpacity="0.75" />
          <stop offset="1" stopColor={YELLOW} stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M0 70 Q540 210 1080 70" fill="none" stroke={wire} strokeWidth="3" />
      {Array.from({ length: shown }, (_, i) => {
        const u = (i + 0.5) / shown
        const x = u * 1080
        const y = 70 + Math.sin(u * Math.PI) * 70
        const on = Math.min(1, Math.max(0, (lit / count) * shown - (shown - 1 - i)))
        return (
          <g key={i}>
            <circle cx={x} cy={y + 24} r={44} fill="url(#pijar)" opacity={on} />
            <rect x={x - 5} y={y - 3} width="10" height="13" fill={wire} />
            <ellipse cx={x} cy={y + 24} rx="10" ry="14" fill={YELLOW} fillOpacity={on} stroke={wire} strokeWidth="2" />
          </g>
        )
      })}
    </svg>
  )
}

type SceneProps = { scene: SceneData; time: number; exit: number; opaque: boolean; src?: string; count: number; lit: number }

function Scene({ scene, time, exit, opaque, src, count, lit }: SceneProps) {
  const { look, text, starts, until, credit } = scene
  const { bg, top, height } = LOOKS[look]
  const hold = Math.min(until - 0.05, PHOTO_MAX)
  const life = Math.max(0, time)

  let move = `scale(${1 + Math.min(life, 8) * (look === 'awal' ? 0.03 : 0.008)})`
  let blur = exit * 16
  let opacity = 1 - exit
  if (look === 'huruf') blur += (1 - ramp(time, -0.3, 0.45)) * 26
  if (isPhoto(look) && until - hold > 0.7) {
    // Foto sudah pergi: tulisannya pindah ke tengah sambil kabur, lalu tajam lagi.
    const back = ramp(time, hold - 0.4, hold + 0.4, swing)
    move = `translateY(${back * (960 - top - height / 2)}px) ${move}`
    blur += Math.sin(back * Math.PI) * 18
  }
  if (look === 'penutup') {
    const away = ramp(time, starts[starts.length - 1] + 0.8, until - 0.1, Easing.inOut(Easing.sin))
    move = `scale(${1.04 - 0.74 * away})`
    opacity *= 1 - ramp(away, 0.35, 1, Easing.linear)
    blur += away * 5
  }
  if (exit) move += ` scale(${1 + exit * 0.08})`

  return (
    <AbsoluteFill style={{ background: opaque ? bg : undefined }}>
      {isPhoto(look) && <div style={{ opacity: 1 - exit }}><Photo look={look} src={src} time={time} hold={hold} /></div>}
      <Lyric look={look} text={text} starts={starts} time={time} style={{ transform: move, opacity, filter: blur > 0.15 ? `blur(${blur}px)` : undefined }} />
      {credit && (
        <div className="absolute top-[1330px] left-0 w-[1080px] text-center text-[58px] italic" style={{ color: YELLOW, fontFamily: 'Vollkorn', fontWeight: 400, opacity: opacity * ramp(time, 0.6, 1.4) }}>
          {credit}
        </div>
      )}
      <Bulbs count={count} lit={lit} wire={bg === WHITE ? BLACK : '#cfc6bb'} />
    </AbsoluteFill>
  )
}

function buildScenes({ title, credit, lines }: NatalConfig, end: number): SceneData[] {
  const looks = lineLooks(lines)
  const scenes: SceneData[] = lines.map(({ text, from }, i) => {
    const until = (lines[i + 1]?.from ?? end) - from
    return { text, from, look: looks[i], until, starts: wordStarts(text, until) }
  })
  const gap = lines[0]?.from ?? end
  if (title && gap >= 1.5) {
    scenes.unshift({ text: title, credit, look: 'awal', from: 0, until: gap, starts: title.split(/\s+/).map((_, i) => i * 0.25 - 0.35) })
  }
  return scenes
}

/** Cara latar baru masuk, menurut warnanya. Putih ke hitam disapu, supaya tidak lewat abu-abu. */
function revealStyle(bg: string, t: number, before: string): CSSProperties {
  if (bg === MAIN) return { clipPath: `inset(${(1 - t) * 50}% 0)` }
  if (bg === WHITE) return { clipPath: `inset(0 0 0 ${(1 - t) * 100}%)` }
  if (before === WHITE) return { clipPath: `inset(${(1 - t) * 100}% 0 0 0)` }
  return { opacity: t }
}

export function NatalSunyi(config: NatalConfig) {
  const ready = useFonts(FONTS)
  const { fps, durationInFrames } = useVideoConfig()
  const now = useCurrentFrame() / fps
  const scenes = buildScenes(config, durationInFrames / fps)
  const enter = scenes.map((scene, i) => (i ? scene.from - Math.min(0.3, scenes[i - 1].until * 0.3) : 0))
  const current = enter.findLastIndex((at) => at <= now)
  if (!ready || current < 0) return <AbsoluteFill style={{ background: BLACK }} />

  const draw = (i: number, exit: number, opaque: boolean) => {
    const scene = scenes[i]
    const time = now - scene.from
    // Lampu terakhir baru padam bersama tulisan penutup.
    const gone = i === scenes.length - 1
      ? ramp(time, scene.starts[scene.starts.length - 1] + 0.8, scene.until - 0.2, Easing.inOut(Easing.sin))
      : ramp(now, enter[i + 1] - 0.2, enter[i + 1] + 0.4)
    return (
      <Scene
        scene={scene} time={time} exit={exit} opaque={opaque} count={scenes.length} lit={scenes.length - i - gone}
        src={isPhoto(scene.look) ? config.photos?.[scene.look] : undefined}
      />
    )
  }

  const start = enter[current]
  const going = current > 0 && now < start + ENTER
  const bg = LOOKS[scenes[current].look].bg
  const before = current > 0 ? LOOKS[scenes[current - 1].look].bg : bg
  const same = going && before === bg

  return (
    <AbsoluteFill className="overflow-hidden" style={{ background: BLACK, '--natal-main': config.main } as CSSProperties}>
      {going && draw(current - 1, ramp(now, start - 0.05, start + 0.4, Easing.inOut(Easing.quad)), true)}
      <AbsoluteFill style={going && !same ? revealStyle(bg, ramp(now, start, start + ENTER, swing), before) : undefined}>
        {draw(current, 0, !same)}
      </AbsoluteFill>
    </AbsoluteFill>
  )
}

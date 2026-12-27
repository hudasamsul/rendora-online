import { useMemo } from 'react'
import {
  AbsoluteFill, Easing, Img, interpolate, useCurrentFrame, useVideoConfig,
} from 'remotion'
import '@fontsource/league-gothic/400.css'
import { useFonts } from '../useFonts'
import { wordStarts } from '../words'
import type { PosterConfig } from './config'
import { FONT, LEADING, layoutRows } from './rows'

const BOX = { left: 60, top: 210, width: 960, height: 1500 }
const HALF = 960
const HALF_BOX = { left: 60, width: 960, height: 760 }
const FONTS = [`40px "${FONT}"`]
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const

/** Foto memenuhi separuh layar. Letaknya bergantian atas dan bawah, hurufnya di separuh yang lain. */
function Photo({ src, time, low }: { src: string; time: number; low: boolean }) {
  return (
    <div className="absolute left-0 w-full overflow-hidden" style={{ top: low ? HALF : 0, height: HALF }}>
      <Img src={src} className="size-full object-cover" style={{ transform: `scale(${1.04 + Math.min(Math.max(time, 0), 8) * 0.015})` }} />
    </div>
  )
}

type LyricProps = { text: string; gap: number; time: number; color: string; box: typeof BOX }

function Lyric({ text, gap, time, color, box }: LyricProps) {
  const rows = useMemo(() => layoutRows(text, box.width, box.height), [text, box.width, box.height])
  const starts = useMemo(() => wordStarts(text, gap), [text, gap])
  return (
    <div
      className="absolute flex flex-col justify-center"
      style={{
        ...box, color, fontFamily: `"${FONT}"`,
        // Dorongan pelan, supaya huruf yang sudah tampil tidak membeku.
        transform: `scale(${1 + Math.min(Math.max(time, 0), 8) * 0.006})`, transformOrigin: '0 50%',
      }}
    >
      {rows.map(({ words, size }, i) => (
        <div
          key={i}
          className="whitespace-pre"
          style={{ fontSize: size, lineHeight: LEADING, height: size * LEADING, clipPath: 'inset(-0.02em -1em -0.08em -1em)' }}
        >
          {words.map(({ word, index }, n) => {
            const rise = interpolate(time, [starts[index] - 0.06, starts[index] + 0.36], [0, 1], {
              ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1),
            })
            return (
              <span
                key={index}
                className="inline-block whitespace-pre"
                style={{ opacity: rise > 0 ? 1 : 0, transform: `translateY(${(1 - rise) * 105}%)` }}
              >
                {word}{n < words.length - 1 ? ' ' : ''}
              </span>
            )
          })}
        </div>
      ))}
    </div>
  )
}

export function PosterLirik({ lines, photos, light, dark }: PosterConfig) {
  const ready = useFonts(FONTS)
  const { fps, durationInFrames } = useVideoConfig()
  const now = useCurrentFrame() / fps

  // Panel mulai menyapu sedikit sebelum barisnya dinyanyikan, jadi kata pertama jatuh tepat waktu.
  const enterAt = (i: number) => (i ? lines[i].from - 0.3 : 0)
  const current = lines.findLastIndex((_, i) => enterAt(i) <= now)
  const wipe = current < 1 ? 1 : interpolate(now - enterAt(current), [0, 0.55], [0, 1], {
    ...clamp, easing: Easing.bezier(0.76, 0, 0.24, 1),
  })
  const sideways = current % 2 === 1
  const hidden = `${(1 - wipe) * 100}%`

  const panel = (i: number) => {
    const { text, from } = lines[i]
    const until = lines[i + 1]?.from ?? durationInFrames / fps
    const [background, color] = i % 2 ? [light, dark] : [dark, light]
    const src = photos[i]
    const low = i % 2 === 1
    const box = src ? { ...HALF_BOX, top: low ? 100 : HALF + 80 } : BOX
    return (
      <AbsoluteFill style={{ background }}>
        {src && <Photo src={src} time={now - from} low={low} />}
        <Lyric text={text} gap={until - from} time={now - from} color={color} box={box} />
      </AbsoluteFill>
    )
  }

  return (
    <AbsoluteFill className="overflow-hidden" style={{ background: dark }}>
      {ready && wipe < 1 && (
        <AbsoluteFill style={{ transform: sideways ? `translateX(${wipe * -22}%)` : `translateY(${wipe * -22}%)` }}>
          {panel(current - 1)}
        </AbsoluteFill>
      )}
      {ready && current >= 0 && (
        <AbsoluteFill style={{ clipPath: sideways ? `inset(0 0 0 ${hidden})` : `inset(${hidden} 0 0 0)` }}>
          {panel(current)}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  )
}

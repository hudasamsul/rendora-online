import type { CSSProperties, ReactNode } from 'react'
import { AbsoluteFill, Easing, Img, interpolate, useCurrentFrame, useVideoConfig } from 'remotion'
import '@fontsource/vollkorn/400.css'
import '@fontsource/vollkorn/400-italic.css'
import '@fontsource/vollkorn/600.css'
import { useFonts } from '../useFonts'
import type { AlbumConfig } from './config'

const FONTS = ['400 40px Vollkorn', 'italic 400 40px Vollkorn', '600 40px Vollkorn']
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const

// Semua adegan terletak di satu lembar kertas besar. Kamera yang berpindah.
// thread: bagian benang (0 sampai 1) yang sudah terlihat saat kamera tiba.
const PAGES = [
  { from: 0, x: 0, y: 0, thread: 0.07 },
  { from: 3.5, x: 1080, y: 300, thread: 0.305 },
  { from: 7, x: 1080, y: 2220, thread: 0.512 },
  { from: 11, x: 0, y: 2520, thread: 0.722 },
  { from: 15, x: 1080, y: 4740, thread: 1 },
]
const MOVE = 0.47 // setengah lama perpindahan kamera, dalam detik

// Satu benang dari foto pertama sampai garis bawah nama pengirim.
const THREAD = [
  'M 540 700',
  'C 800 620, 960 760, 1080 720 S 1500 900, 1700 1000',
  'S 2110 1200, 2110 1600 L 2110 2220',
  'C 2110 2500, 1700 2500, 1750 2900 S 1500 3500, 1080 3470',
  'S 500 3300, 540 3700 S 1040 3700, 1040 4100 L 1040 4500',
  'C 1040 4800, 1150 4800, 1150 5100 L 1150 6060',
  'C 1150 6180, 1200 6176, 1300 6170 S 1700 6186, 1960 6164',
].join(' ')

const useSeconds = () => useCurrentFrame() / useVideoConfig().fps

function camera(now: number) {
  const easing = Easing.inOut(Easing.cubic)
  let { x, y } = PAGES[0]
  let thread = interpolate(now, [0.2, 1.33], [0, PAGES[0].thread], clamp)
  PAGES.slice(1).forEach((page, i) => {
    const start = page.from - MOVE
    const move = interpolate(now, [start, page.from + MOVE], [0, 1], { ...clamp, easing })
    const lead = i === PAGES.length - 2 ? 1.13 : MOVE
    x += (page.x - x) * move
    y += (page.y - y) * move
    thread += (page.thread - thread) * interpolate(now, [start, page.from + lead], [0, 1], { ...clamp, easing })
  })
  return { x, y, thread }
}

type PrintProps = { src: string; at: number; x: number; y: number; w: number; h: number; tilt: number }

function Print({ src, at, x, y, w, h, tilt }: PrintProps) {
  const now = useSeconds()
  const t = interpolate(now, [at, at + 0.53], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) })
  const drift = interpolate(now, [at, at + 4.3], [1.08, 1], { extrapolateRight: 'clamp' })
  return (
    <div
      className="absolute bg-[#fffdf8] p-6"
      style={{
        left: x, top: y, width: w, height: h, opacity: Math.min(1, t * 2.5),
        transform: `translateY(${(1 - t) * -70}px) rotate(${tilt + (1 - t) * 5}deg) scale(${1.12 - 0.12 * t})`,
        boxShadow: `0 ${8 + 40 * (1 - t)}px ${18 + 50 * (1 - t)}px rgba(42,36,33,.28)`,
      }}
    >
      <div className="size-full overflow-hidden bg-[#cfc4b0]">
        <Img src={src} className="size-full object-cover" style={{ transform: `scale(${drift})` }} />
      </div>
    </div>
  )
}

function Words({ text, at, style }: { text: string; at: number; style: CSSProperties }) {
  const now = useSeconds()
  return (
    <div className="wrap-anywhere" style={style}>
      {text.split(/(\s+)/).map((word, i) => (
        <span key={i} className="whitespace-pre-wrap" style={{ opacity: interpolate(now, [at + i * 0.05, at + i * 0.05 + 0.3], [0, 1], clamp) }}>
          {word}
        </span>
      ))}
    </div>
  )
}

function Page({ index, children }: { index: number; children: ReactNode }) {
  const { x, y } = PAGES[index]
  return <div className="absolute h-[1920px] w-[1080px]" style={{ left: x, top: y }}>{children}</div>
}

const caption = (top: number): CSSProperties => ({ position: 'absolute', left: 120, top, width: 820, fontSize: 62, lineHeight: 1.25 })

export function AlbumKenangan({ title, date, captions, message, sender, photos, thread, paper }: AlbumConfig) {
  useFonts(FONTS)
  const view = camera(useSeconds())

  return (
    <AbsoluteFill className="overflow-hidden text-[#2a2421]" style={{ background: paper, fontFamily: 'Vollkorn, serif', fontWeight: 400 }}>
      <div className="absolute" style={{ transform: `translate(${-view.x}px, ${-view.y}px)` }}>
        <svg width={2160} height={6660} className="absolute top-0 left-0 max-w-none">
          <path
            d={THREAD} pathLength={1} fill="none" stroke={thread} strokeWidth={9} strokeLinecap="round"
            strokeDasharray="1 1" strokeDashoffset={1 - view.thread} opacity={view.thread > 0 ? 1 : 0}
          />
        </svg>
        <Page index={0}>
          <Print src={photos[0]} at={0} x={180} y={220} w={720} h={860} tilt={-2.5} />
          <div className="absolute top-[1160px] left-[120px] w-[860px]">
            <Words text={title} at={0.47} style={{ fontSize: 122, lineHeight: 1.04, fontWeight: 600, letterSpacing: '-0.015em' }} />
            <Words text={date} at={1} style={{ marginTop: 34, fontSize: 52, fontStyle: 'italic' }} />
          </div>
        </Page>
        <Page index={1}>
          <Print src={photos[1]} at={3.37} x={100} y={190} w={860} h={1160} tilt={1.5} />
          <Words text={captions[0]} at={4.1} style={caption(1440)} />
        </Page>
        <Page index={2}>
          <Print src={photos[2]} at={6.87} x={80} y={170} w={620} h={760} tilt={-4} />
          <Print src={photos[3]} at={7.8} x={390} y={830} w={600} h={740} tilt={3} />
          <Words text={captions[1]} at={8.33} style={caption(1650)} />
        </Page>
        <Page index={3}>
          <Print src={photos[4]} at={10.87} x={100} y={130} w={780} h={460} tilt={-1.5} />
          <Print src={photos[5]} at={11.4} x={200} y={580} w={780} h={460} tilt={1.8} />
          <Print src={photos[6]} at={11.93} x={110} y={1040} w={780} h={460} tilt={-1} />
          <Words text={captions[2]} at={12.53} style={caption(1600)} />
        </Page>
        <Page index={4}>
          <div className="absolute top-[240px] left-[150px] flex h-[940px] w-[820px] items-end">
            <Words text={message} at={15.4} style={{ fontSize: 88, lineHeight: 1.16, fontWeight: 600, width: '100%' }} />
          </div>
          <Words text={sender} at={16.33} style={{ position: 'absolute', left: 150, top: 1310, width: 820, fontSize: 68, fontStyle: 'italic' }} />
        </Page>
      </div>
    </AbsoluteFill>
  )
}

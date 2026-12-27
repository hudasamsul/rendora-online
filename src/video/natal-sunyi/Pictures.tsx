import { Img, random } from 'remotion'
import type { PhotoLook } from './config'

const YELLOW = '#f2b84b'

type SnowProps = { time: number; count: number; width: number; height: number }

function Snow({ time, count, width, height }: SnowProps) {
  return Array.from({ length: count }, (_, i) => {
    const depth = 0.35 + random(`d${i}`) * 0.65
    const y = (random(`y${i}`) * height + time * 95 * depth) % (height + 20)
    const x = random(`x${i}`) * width + Math.sin(time * 0.7 + i) * 16 * depth
    return <circle key={i} cx={x} cy={y - 10} r={1.5 + depth * 4.5} fill="#fff" opacity={0.25 + depth * 0.55} />
  })
}

const Glow = ({ id }: { id: string }) => (
  <radialGradient id={id}>
    <stop offset="0" stopColor="#fff0c9" />
    <stop offset="0.18" stopColor={YELLOW} />
    <stop offset="0.4" stopColor={YELLOW} stopOpacity="0.3" />
    <stop offset="1" stopColor={YELLOW} stopOpacity="0" />
  </radialGradient>
)

function Tree({ time }: { time: number }) {
  const lights = Array.from({ length: 120 }, (_, i) => {
    const down = Math.sqrt(random(`t${i}`))
    const side = (random(`s${i}`) * 2 - 1) * (0.55 + 0.45 * ((down * 5) % 1))
    return { x: 540 + side * down * 390, y: 230 + down * 830, r: 14 + random(`r${i}`) * 34, red: i % 9 === 0, i }
  })
  return (
    <svg viewBox="0 0 1080 1220" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
      <defs><Glow id="lampu" /></defs>
      <rect width="1080" height="1220" fill="#1d0b0a" />
      <g transform="translate(40 150) scale(0.926 0.88)">
      <path d="M540 190 L650 420 L610 415 L750 640 L700 632 L850 870 L790 860 L960 1090 L120 1090 L290 860 L230 870 L380 632 L330 640 L470 415 L430 420Z" fill="#0b0f0c" />
      <rect x="500" y="1085" width="80" height="135" fill="#0a0605" />
      {lights.map(({ x, y, r, red, i }) => (red
        ? <circle key={i} cx={x} cy={y} r={r * 0.42} fill="#8f1a22" />
        : <circle key={i} cx={x} cy={y} r={r} fill="url(#lampu)" opacity={0.62 + 0.38 * Math.sin(time * 1.6 + i * 2.4)} />))}
      <circle cx="540" cy="190" r="90" fill="url(#lampu)" />
      </g>
    </svg>
  )
}

function WindowView({ time }: { time: number }) {
  return (
    <svg viewBox="0 0 840 1020" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
      <defs><Glow id="lampu" /></defs>
      <rect width="840" height="1020" fill="#30343a" />
      <path d="M176 480 H214 V590 H176Z M470 440 H512 V570 H470Z M738 540 H772 V640 H738Z" fill="#15171a" />
      <path d="M170 470 H220 V486 H170Z M464 430 H518 V446 H464Z M732 530 H778 V546 H732Z" fill="#dfe2e4" />
      <path d="M0 640 L130 520 L250 640 L250 600 L400 470 L560 610 L560 660 L690 560 L840 680 V1020 H0Z" fill="#15171a" />
      <path d="M0 640 L130 520 L250 640 L236 648 L130 546 L0 664Z M250 600 L400 470 L560 610 L546 620 L400 496 L250 624Z M560 660 L690 560 L840 680 V704 L690 586 L560 684Z" fill="#dfe2e4" />
      <circle cx="402" cy="690" r="150" fill="url(#lampu)" opacity="0.7" />
      <rect x="374" y="650" width="56" height="78" fill={YELLOW} />
      <path d="M402 650 V728 M374 689 H430" stroke="#15171a" strokeWidth="6" />
      <path d="M0 905 Q220 860 430 900 T840 880 V1020 H0Z" fill="#cfd3d6" />
      <Snow time={time} count={90} width={840} height={1020} />
    </svg>
  )
}

function Street({ time }: { time: number }) {
  const lamps = [1, 0.62, 0.4, 0.27, 0.18]
  return (
    <svg viewBox="0 0 1080 1240" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
      <defs><Glow id="lampu" /></defs>
      <rect width="1080" height="1240" fill="#24262a" />
      <path d="M0 0 L190 130 V230 L330 300 V360 L440 420 V600 L0 900Z M1080 60 L850 190 V270 L740 320 V380 L640 430 V600 L1080 900Z" fill="#101113" />
      <path d="M0 880 L470 590 H610 L1080 880 V1240 H0Z" fill="#b9bdc0" />
      <path d="M170 1240 L518 590 H562 L910 1240Z" fill="#4a4d51" />
      <path d="M400 1240 L530 600 L536 600 L470 1240Z M680 1240 L550 600 L544 600 L610 1240Z" fill="#9ea2a5" />
      {[[70, 420], [70, 560], [250, 440], [930, 470], [1000, 620]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={i === 2 ? 26 : 44} height={i === 2 ? 40 : 66} fill={i === 3 ? YELLOW : '#2a2c30'} />
      ))}
      {[...lamps].reverse().map((s) => {
        const x = 540 - 400 * s
        const foot = 590 + 420 * s
        const top = foot - 760 * s
        return (
          <g key={s}>
            <path d={`M${x} ${foot} V${top} H${x + 70 * s}`} fill="none" stroke="#08090a" strokeWidth={16 * s} />
            <circle cx={x + 70 * s} cy={top + 14 * s} r={230 * s} fill="url(#lampu)" opacity={0.92 + 0.08 * Math.sin(time * 2 + s * 20)} />
          </g>
        )
      })}
      <Snow time={time} count={110} width={1080} height={1240} />
    </svg>
  )
}

const DRAWN = { pohon: Tree, jendela: WindowView, jalanan: Street }

/** Foto pengguna, atau gambar pengganti selama slotnya kosong. */
export function Picture({ look, src, time }: { look: PhotoLook; src?: string; time: number }) {
  if (!src) {
    const Drawing = DRAWN[look]
    return <Drawing time={time} />
  }
  // Warna foto ditarik ke arah hangat dan redup supaya sepadan dengan palet.
  return <Img src={src} className="block size-full object-cover brightness-88 contrast-106 saturate-80 sepia-22" />
}

// Menolak berkas yang tidak boleh masuk repositori: rahasia, media, dan berkas besar.
import { execFileSync } from 'node:child_process'
import { existsSync, statSync } from 'node:fs'

const MAX_MB = 2
const FORBIDDEN = [
  [/(^|\/)\.env(?!\.example$)(\..*)?$/, 'berkas rahasia'],
  [/\.(pem|key|p12|pfx)$/i, 'berkas kunci'],
  [/\.(mp4|mov|webm|mp3|m4a|wav|ogg)$/i, 'lagu atau video'],
  [/^album-kenangan\//, 'proyek contoh'],
]

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).split('\0').filter(Boolean)
const files = git('ls-files', '-z', '--cached', '--others', '--exclude-standard').filter((f) => existsSync(f))

const problems = files.flatMap((file) => {
  const match = FORBIDDEN.find(([pattern]) => pattern.test(file))
  if (match) return [`${file}: ${match[1]}`]
  const mb = statSync(file).size / 1024 ** 2
  return mb > MAX_MB ? [`${file}: ${mb.toFixed(1)} MB, batasnya ${MAX_MB} MB`] : []
})

if (problems.length) {
  console.error(`Berkas ini tidak boleh masuk repositori:\n- ${problems.join('\n- ')}`)
  process.exit(1)
}
console.log(`${files.length} berkas aman untuk repositori.`)

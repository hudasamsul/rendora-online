import { useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { TEMPLATES, priceLabel } from '../landing/catalog'
import { Scenery } from '../landing/Scenery'
import { createOrder } from '../orders/store'
import { usePage } from '../pages/usePage'
import { signIn, signOut, useSession, type Session } from './session'
import { PASSWORD_MIN, validate, type Account, type Errors, type Mode } from './validate'

const TEXT = {
  masuk: { title: 'Masuk', heading: 'Masuk ke akunmu', submit: 'Masuk', ask: 'Belum punya akun?', other: 'daftar', otherLabel: 'Daftar' },
  daftar: { title: 'Daftar', heading: 'Buat akun', submit: 'Buat akun', ask: 'Sudah punya akun?', other: 'masuk', otherLabel: 'Masuk' },
}

type FieldProps = Omit<React.ComponentProps<'input'>, 'name'> & {
  name: keyof Account
  label: string
  hint?: string
  error?: string
  children?: React.ReactNode
}

function Field({ name, label, hint, error, children, ...input }: FieldProps) {
  const described = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(' ')
  return (
    <div>
      <label htmlFor={name} className="font-bold">{label}</label>
      <div className="mt-1.5 flex gap-2">
        <input id={name} name={name} aria-invalid={error ? true : undefined} aria-describedby={described || undefined} className="field aria-invalid:border-2 aria-invalid:border-ink" {...input} />
        {children}
      </div>
      {hint && <p id={`${name}-hint`} className="mt-1.5 text-base text-stone">{hint}</p>}
      {error && <p id={`${name}-error`} role="alert" className="mt-1.5 font-bold">{error}</p>}
    </div>
  )
}

function AuthForm({ mode, onDone }: { mode: Mode; onDone: (session: Session) => void }) {
  const [values, setValues] = useState<Account>({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [shown, setShown] = useState(false)
  const form = useRef<HTMLFormElement>(null)

  const bind = (name: keyof Account) => ({
    name, value: values[name], error: errors[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      setValues({ ...values, [name]: e.target.value })
      setErrors({ ...errors, [name]: undefined })
    },
  })

  const submit = (e: React.SubmitEvent) => {
    e.preventDefault()
    const found = validate(mode, values)
    setErrors(found)
    const [first] = Object.keys(found)
    if (first) return form.current?.querySelector<HTMLInputElement>(`#${first}`)?.focus()
    const email = values.email.trim()
    onDone({ email, name: values.name.trim() || email.split('@')[0] })
  }

  return (
    <form ref={form} noValidate onSubmit={submit} className="mt-6 grid gap-5">
      {mode === 'daftar' && <Field {...bind('name')} label="Nama" autoComplete="name" />}
      <Field {...bind('email')} label="Email" type="email" autoComplete="email" />
      <Field
        {...bind('password')} label="Kata sandi" type={shown ? 'text' : 'password'}
        autoComplete={mode === 'daftar' ? 'new-password' : 'current-password'}
        hint={mode === 'daftar' ? `Paling sedikit ${PASSWORD_MIN} huruf atau angka.` : undefined}
      >
        <button type="button" onClick={() => setShown(!shown)} aria-label={shown ? 'Tutup kata sandi' : 'Lihat kata sandi'} className="btn-line w-20 shrink-0 px-0">
          {shown ? 'Tutup' : 'Lihat'}
        </button>
      </Field>
      <button type="submit" className="btn-pine w-full">{TEXT[mode].submit}</button>
    </form>
  )
}

/** Halaman masuk dan daftar. Kalau datang dari modal template, pesanannya langsung dibuat. */
export default function AuthPage({ mode }: { mode: Mode }) {
  const { title, heading, ask, other, otherLabel } = TEXT[mode]
  usePage(`${title} | Rendora`)
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const picked = TEMPLATES.find(({ id }) => id === params.get('template'))
  const session = useSession()
  // Yang sudah masuk sebelum halaman ini dibuka. Setelah formulir dikirim, halamannya langsung berpindah.
  const [known, setKnown] = useState(session)

  const next = () => navigate(picked ? `/dashboard/${createOrder(picked)}` : '/dashboard', { replace: true })

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="wrap mt-3">
        <div className="bar">
          <Link to="/" className="bar-brand">RENDORA</Link>
          <Link to="/" className="bar-link">Beranda</Link>
        </div>
      </header>
      <main className="wrap flex grow flex-col py-3 sm:pb-6">
        <div className="grid grow grid-cols-1 overflow-hidden rounded-panel bg-cream lg:grid-cols-2">
          <div className="auth-form mx-auto w-full max-w-lg self-center px-4 py-10 sm:px-8">
            <h1 className="title">{heading}</h1>
            {picked && (
              <div className="mt-6 flex items-center gap-4 border-y border-line py-3">
                <img src={picked.cover} alt="" width="540" height="960" className={`h-20 w-16 rounded-control object-cover ${picked.focus}`} />
                <p><span className="block text-xl font-bold">{picked.name}</span>{priceLabel(picked)}</p>
              </div>
            )}
            {known ? (
              <div className="mt-6">
                <p className="break-words">Kamu sudah masuk sebagai <strong>{known.name}</strong>.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button type="button" onClick={next} className="btn-pine">{picked ? 'Lanjut isi foto' : 'Buka pesanan saya'}</button>
                  <button type="button" onClick={() => { signOut(); setKnown(null) }} className="btn-line">Keluar</button>
                </div>
              </div>
            ) : (
              <>
                <p className="mt-4 text-base text-stone">Mode contoh: akunnya belum disimpan, dan email apa pun bisa masuk. Jangan pakai kata sandi aslimu.</p>
                <AuthForm mode={mode} onDone={(session) => { signIn(session); next() }} />
                <p className="mt-4">
                  {ask} <Link to={{ pathname: `/${other}`, search: params.toString() }} className="inline-flex min-h-11 items-center font-bold underline underline-offset-4 hover:text-pine">{otherLabel}</Link>
                </p>
              </>
            )}
          </div>
          <Scenery
            className="hidden lg:block"
            title={<p aria-hidden="true" className="hero-title absolute inset-x-0 bottom-[51.5%] text-center text-[18cqw] leading-[0.72] font-black tracking-[-0.02em]">RENDORA</p>}
          />
        </div>
      </main>
    </div>
  )
}

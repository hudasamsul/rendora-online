/** Aturan isian akun. Tidak bergantung pada browser, supaya nanti dipakai juga oleh server. */
export type Mode = 'masuk' | 'daftar'
export type Account = { name: string; email: string; password: string }
export type Errors = Partial<Record<keyof Account, string>>

export const NAME_MAX = 60
export const PASSWORD_MIN = 8

export function validate(mode: Mode, { name, email, password }: Account): Errors {
  const errors: Errors = {}
  if (mode === 'daftar') {
    if (!name.trim()) errors.name = 'Tulis namamu.'
    else if (name.trim().length > NAME_MAX) errors.name = `Nama paling panjang ${NAME_MAX} huruf.`
  }
  if (!email.trim()) errors.email = 'Tulis alamat emailmu.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Alamat email belum lengkap. Contohnya nama@email.com.'
  if (!password) errors.password = 'Tulis kata sandimu.'
  else if (mode === 'daftar' && password.length < PASSWORD_MIN) errors.password = `Kata sandi paling sedikit ${PASSWORD_MIN} huruf atau angka.`
  return errors
}

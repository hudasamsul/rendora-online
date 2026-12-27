import { Link } from 'react-router'

export function MissingOrder({ back }: { back: string }) {
  return (
    <div className="panel-tight">
      <h1 className="title">Pesanan tidak ditemukan</h1>
      <p className="mt-4 max-w-xl text-xl">Pesanan yang dibuat di mode contoh hilang saat halaman dimuat ulang.</p>
      <Link to={back} className="btn-pine mt-6">Lihat daftar pesanan</Link>
    </div>
  )
}

import { useNavigate } from 'react-router'
import type { Template } from '../landing/catalog'
import { TemplateGrid } from '../landing/TemplateGrid'
import { usePage } from '../pages/usePage'
import { createOrder } from './store'

export default function NewOrderPage() {
  usePage('Buat pesanan | Rendora')
  const navigate = useNavigate()
  const start = (template: Template) => navigate(`/dashboard/${createOrder(template)}`)
  return (
    <div className="panel-tight">
      <h1 className="title">Buat pesanan</h1>
      <p className="mt-3 mb-4 text-xl">Pilih template. Pesanannya dibuat sebagai draf dan belum perlu dibayar.</p>
      <TemplateGrid onPick={start} />
    </div>
  )
}

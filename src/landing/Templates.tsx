import { useState } from 'react'
import type { Template } from './catalog'
import { TemplateDialog } from './TemplateDialog'
import { TemplateGrid } from './TemplateGrid'

export function Templates() {
  const [picked, setPicked] = useState<Template | null>(null)
  return (
    <section id="template" aria-labelledby="template-title" className="panel">
      <h2 id="template-title" className="title">Putar dulu, baru beli</h2>
      <p className="mt-2 mb-4 max-w-2xl text-xl">Pilih template untuk memutar videonya sampai selesai.</p>
      <TemplateGrid onPick={setPicked} opensDialog />
      {picked && <TemplateDialog template={picked} onClose={() => setPicked(null)} />}
    </section>
  )
}

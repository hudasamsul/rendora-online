import { Component, type ReactNode } from 'react'

/** Kalau pemutar gagal dimuat, hanya kotak videonya yang berganti pesan. */
export class StageBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div role="alert" className="flex aspect-9/16 flex-col items-center justify-center gap-4 rounded-card bg-sand p-5 text-center">
        <p>Videonya gagal dimuat. Periksa koneksimu, lalu muat ulang.</p>
        <button type="button" onClick={() => location.reload()} className="btn-pine">Muat ulang</button>
      </div>
    )
  }
}

import { useEffect, useRef, useState } from 'react'
import { MESSAGE_MAX, type Order, type Role } from './orders'
import { timeText } from './status'
import { dispatch } from './store'

export function Chat({ order, as }: { order: Order; as: Role }) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const log = useRef<HTMLDivElement>(null)
  const { id, messages } = order

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [messages.length])

  const send = (e: React.SubmitEvent) => {
    e.preventDefault()
    const failed = dispatch(id, { type: 'message', from: as, text })
    setError(failed ?? '')
    if (!failed) setText('')
  }

  return (
    <section aria-labelledby="chat-title">
      <h2 id="chat-title" className="text-2xl font-bold">{as === 'admin' ? `Chat dengan ${order.customer}` : 'Chat dengan admin'}</h2>
      <div ref={log} role="log" aria-labelledby="chat-title" tabIndex={0} className="mt-4 flex max-h-96 min-h-40 flex-col gap-3 overflow-y-auto rounded-card border border-line bg-white p-4">
        {!messages.length && <p className="m-auto max-w-xs text-center text-stone">Belum ada pesan. Tulis di sini kalau ada yang ingin ditanyakan.</p>}
        {messages.map((message, i) => message.from === 'system' ? (
          <p key={i} className="text-center text-base text-stone">{message.text} {timeText(message.at)}</p>
        ) : (
          <div key={i} className={`max-w-[85%] ${message.from === as ? 'self-end' : 'self-start'}`}>
            <p className={`rounded-card px-4 py-2 break-words whitespace-pre-wrap ${message.from === as ? 'bg-pine text-white' : 'bg-sand'}`}>{message.text}</p>
            <p className={`mt-1 text-base text-stone ${message.from === as ? 'text-right' : ''}`}>
              {message.from === as ? 'Kamu' : message.from === 'admin' ? 'Admin' : order.customer}, {timeText(message.at)}
            </p>
          </div>
        ))}
      </div>
      <form onSubmit={send} className="mt-4">
        <label htmlFor="chat-text" className="font-bold">Tulis pesan</label>
        <div className="mt-2 flex gap-3">
          <input
            id="chat-text" type="text" value={text} maxLength={MESSAGE_MAX} autoComplete="off"
            aria-describedby={error ? 'chat-error' : undefined} onChange={(e) => setText(e.target.value)} className="field"
          />
          <button type="submit" className="btn-pine">Kirim</button>
        </div>
        {error && <p id="chat-error" role="alert" className="mt-2 font-bold">{error}</p>}
      </form>
    </section>
  )
}

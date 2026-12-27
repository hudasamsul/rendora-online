import { Link } from 'react-router'

/** Gambar garis 24 x 24. */
const ICONS = {
  home: 'M4 11l8-7 8 7v9H4zM10 20v-6h4v6',
  template: 'M6 3h12v18H6zM10.5 9v6l4-3z',
  steps: 'M4 6h2M4 12h2M4 18h2M10 6h10M10 12h10M10 18h10',
  faq: 'M4 4h16v13h-8l-5 4v-4H4zM10 8.5a2 2 0 1 1 2.9 1.8c-.6.3-.9.7-.9 1.2M12 14v.01',
  user: 'M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4 21c0-4 3.5-6 8-6s8 2 8 6',
  orders: 'M5 4h14v17H5zM9 9h6M9 13h6M9 17h3',
  add: 'M12 5v14M5 12h14',
}

export type NavItem = { label: string; to: string; icon: keyof typeof ICONS; current?: boolean }

const itemClass = 'flex min-h-13 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-control text-[0.6875rem] leading-none font-semibold whitespace-nowrap transition-colors hover:bg-cream/15 active:bg-cream/25 aria-[current]:bg-lime aria-[current]:font-bold aria-[current]:text-ink min-[22.5rem]:text-xs'

/** Menu di bawah layar untuk ponsel dan tablet, dalam jangkauan ibu jari. */
export function BottomNav({ items }: { items: NavItem[] }) {
  return (
    <nav aria-label="Utama" className="fixed inset-x-3 bottom-3 z-10 mx-auto flex max-w-lg rounded-panel border border-cream/25 bg-ink p-1.5 text-cream lg:hidden">
      {items.map(({ label, to, icon, current }) => {
        const content = (
          <>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round"><path d={ICONS[icon]} /></svg>
            {label}
          </>
        )
        return to.startsWith('#')
          ? <a key={to} href={to} aria-current={current ? 'location' : undefined} className={itemClass}>{content}</a>
          : <Link key={to} to={to} aria-current={current ? 'page' : undefined} className={itemClass}>{content}</Link>
      })}
    </nav>
  )
}

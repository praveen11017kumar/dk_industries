import { Plus } from 'lucide-react'
import { useId, useState } from 'react'

import { cx } from '../lib/cx'

export function Accordion({ items, defaultOpen = 0 }: { items: { q: string; a: string }[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen)
  const base = useId()
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                id={`${base}-b${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-p${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left text-[18px] font-medium tracking-[-0.015em] text-ink hov:text-sea"
              >
                {item.q}
                <Plus aria-hidden strokeWidth={1.5} className={cx('size-5 shrink-0 transition-transform duration-(--duration-base)', isOpen && 'rotate-45')} />
              </button>
            </h3>
            <div id={`${base}-p${i}`} role="region" aria-labelledby={`${base}-b${i}`} hidden={!isOpen} className="pb-6 pr-10 text-[16px] leading-relaxed text-muted">
              {item.a}
            </div>
          </div>
        )
      })}
    </div>
  )
}

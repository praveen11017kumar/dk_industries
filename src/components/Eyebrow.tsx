import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function Eyebrow({ children, tone = 'sand', className }: { children: ReactNode; tone?: 'sand' | 'sea'; className?: string }) {
  return (
    <p className={cx('flex items-center gap-3 text-[14px] font-medium tracking-[0.01em]', tone === 'sea' ? 'text-mist' : 'text-brass-ink', className)}>
      <span aria-hidden className={cx('h-px w-8', tone === 'sea' ? 'bg-mist/60' : 'bg-brass')} />
      {children}
    </p>
  )
}

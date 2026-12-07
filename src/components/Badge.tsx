import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export type BadgeTone = 'neutral' | 'sea' | 'success' | 'brass' | 'danger' | 'glass'

const tones: Record<BadgeTone, string> = {
  neutral: 'bg-sand-2 text-ink-2',
  sea: 'bg-sea/10 text-sea',
  success: 'bg-success-soft text-success',
  brass: 'bg-brass/18 text-brass-ink',
  danger: 'bg-danger-soft text-danger',
  glass: 'bg-white/14 text-foam backdrop-blur',
}

export function Badge({ tone = 'neutral', children, className }: { tone?: BadgeTone; children: ReactNode; className?: string }) {
  return <span className={cx('inline-flex h-7 items-center gap-1.5 rounded-[8px] px-2.5 text-[13px] font-medium', tones[tone], className)}>{children}</span>
}

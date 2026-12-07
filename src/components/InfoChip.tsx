import type { LucideIcon } from 'lucide-react'

import { cx } from '../lib/cx'

export function InfoChip({ icon: Icon, children, className }: { icon: LucideIcon; children: string; className?: string }) {
  return (
    <p className={cx('inline-flex items-center gap-2.5 text-[14px] text-mist', className)}>
      <Icon aria-hidden strokeWidth={1.4} className="size-[18px] text-foam/90" />
      {children}
    </p>
  )
}

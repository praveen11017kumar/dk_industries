import { CircleAlert, CircleCheck, Info } from 'lucide-react'
import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

const tones = {
  success: { cls: 'border-success/25 bg-success-soft text-success', Icon: CircleCheck },
  error: { cls: 'border-danger/25 bg-danger-soft text-danger', Icon: CircleAlert },
  info: { cls: 'border-sea/20 bg-sea/8 text-sea', Icon: Info },
}

export function Alert({ tone = 'info', title, children, className }: { tone?: keyof typeof tones; title: string; children?: ReactNode; className?: string }) {
  const { cls, Icon } = tones[tone]
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={cx('flex gap-3 rounded-[14px] border px-5 py-4', cls, className)}>
      <Icon aria-hidden className="mt-0.5 size-5 shrink-0" />
      <div>
        <p className="text-[15px] font-medium">{title}</p>
        {children && <div className="mt-1 text-[14px] leading-relaxed text-ink-2">{children}</div>}
      </div>
    </div>
  )
}

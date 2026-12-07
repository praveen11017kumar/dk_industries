import type { ReactNode } from 'react'

import { cx } from '../lib/cx'
import { Eyebrow } from './Eyebrow'
import { Headline, type Phrase } from './Headline'

export function SectionHeading({ eyebrow, title, body, action, tone = 'sand', className, id }: { eyebrow?: string; title: Phrase; body?: string; action?: ReactNode; tone?: 'sand' | 'sea'; className?: string; id?: string }) {
  return (
    <div className={cx('flex flex-col gap-6 md:flex-row md:items-end md:justify-between', className)}>
      <div className="max-w-2xl">
        {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
        <Headline id={id} phrase={title} tone={tone} className="mt-4 text-title" />
        {body && <p className={cx('mt-5 max-w-xl text-[17px] leading-relaxed', tone === 'sea' ? 'text-mist' : 'text-muted')}>{body}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

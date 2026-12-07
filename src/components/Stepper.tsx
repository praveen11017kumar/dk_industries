import { Check } from 'lucide-react'

import { cx } from '../lib/cx'

export function Stepper({ steps, current }: { steps: readonly string[]; current: number }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-3 gap-y-2" aria-label="Progress">
      {steps.map((s, i) => {
        const done = i < current
        const active = i === current
        return (
          <li key={s} className="flex items-center gap-3" aria-current={active ? 'step' : undefined}>
            <span
              className={cx(
                'round grid size-8 place-items-center rounded-full border text-[13px] font-medium',
                done && 'border-navy bg-navy text-foam',
                active && 'border-navy text-navy',
                !done && !active && 'border-line-strong text-muted',
              )}
            >
              {done ? <Check aria-hidden className="size-4" /> : i + 1}
              {done && <span className="sr-only">Done:</span>}
            </span>
            <span className={cx('text-[14px]', active ? 'font-medium text-ink' : 'text-muted')}>{s}</span>
            {i < steps.length - 1 && <span aria-hidden className="hidden h-px w-8 bg-line-strong sm:block" />}
          </li>
        )
      })}
    </ol>
  )
}

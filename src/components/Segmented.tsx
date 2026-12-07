import { cx } from '../lib/cx'

/** A row of filter chips. Each is a toggle button with aria-pressed. */
export function Segmented<T extends string>({ options, value, onChange, label, className }: { options: readonly T[]; value: T; onChange: (v: T) => void; label: string; className?: string }) {
  return (
    <div role="group" aria-label={label} className={cx('flex flex-wrap gap-2', className)}>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={value === o}
          onClick={() => onChange(o)}
          className={cx(
            'h-10 rounded-[10px] border px-4 text-[14px] font-medium transition-colors duration-(--duration-fast)',
            value === o ? 'border-navy bg-navy text-foam' : 'border-line-strong bg-shell text-ink-2 hov:border-ink-2',
          )}
        >
          {o}
        </button>
      ))}
    </div>
  )
}

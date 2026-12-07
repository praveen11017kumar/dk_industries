import { dayMonth } from '../lib/format'

export function DateBlock({ iso }: { iso: string }) {
  const d = dayMonth(iso)
  return (
    <span className="flex w-16 flex-col items-center rounded-[12px] bg-shell/95 py-2 text-ink shadow-card">
      <span className="text-[24px] leading-none font-medium tracking-[-0.03em]">{d.day}</span>
      <span className="mt-1 text-[13px] text-muted">{d.month}</span>
    </span>
  )
}

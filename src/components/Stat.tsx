import { cx } from '../lib/cx'

export function Stat({ value, label, tone = 'sand' }: { value: string; label: string; tone?: 'sand' | 'sea' }) {
  return (
    <div className={cx('border-t pt-5', tone === 'sea' ? 'border-white/20' : 'border-line-strong')}>
      <p className={cx('text-[clamp(2rem,4vw,3rem)] leading-none font-medium tracking-[-0.045em]', tone === 'sea' ? 'text-foam' : 'text-ink')}>{value}</p>
      <p className={cx('mt-3 text-[15px]', tone === 'sea' ? 'text-mist' : 'text-muted')}>{label}</p>
    </div>
  )
}

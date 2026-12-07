import { Link } from 'react-router'

import { site } from '../content'
import { cx } from '../lib/cx'

/** The club monogram, set in a copperplate script. Replace with your own mark. */
export function Monogram({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cx('font-script leading-none tracking-[-0.04em] select-none', className)}>
      {site.monogram}
    </span>
  )
}

export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} className={cx('inline-flex items-center justify-center rounded-md px-2 text-foam', className)}>
      <Monogram className="text-[52px] translate-y-[3px]" />
      <span className="sr-only">{site.name}, home</span>
    </Link>
  )
}

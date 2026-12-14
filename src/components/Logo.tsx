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
    <Link to="/" onClick={onClick} aria-label={`${site.name}, home`} className={cx('inline-flex items-center justify-center rounded-md', className)}>
      <img src="/images/ki_logo.webp" alt="" className="h-14 w-auto object-contain brightness-0 invert" />
    </Link>
  )
}

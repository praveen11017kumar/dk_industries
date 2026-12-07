import { cx } from '../lib/cx'

/** The dashed race course that sweeps under the hero headline. */
export function CourseArc({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1100 420" preserveAspectRatio="none" fill="none" className={cx('pointer-events-none animate-course', className)}>
      <path d="M8 4 C 30 260, 300 410, 550 412 C 800 410, 1070 260, 1092 4" stroke="currentColor" strokeWidth="1.2" strokeDasharray="9 8" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

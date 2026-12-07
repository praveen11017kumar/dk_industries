import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import type { Race } from '../content'
import { money } from '../lib/format'
import { Badge } from './Badge'

export const raceStatus = {
  open: { label: 'Entries open', tone: 'success' },
  waitlist: { label: 'Waiting list', tone: 'brass' },
  closed: { label: 'Opens soon', tone: 'neutral' },
} as const

export function RaceRow({ race, entered }: { race: Race; entered?: boolean }) {
  const st = raceStatus[race.status]
  const left = Math.max(race.capacity - race.entries, 0)
  return (
    <article className="group relative grid gap-4 border-b border-line py-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-10 xl:grid-cols-[170px_minmax(0,1fr)_auto]">
      <p className="text-[15px] font-medium text-ink-2 md:col-span-2 xl:col-span-1">{race.dates}</p>
      <div className="min-w-0">
        <h3 className="text-[24px] font-medium tracking-[-0.025em] text-ink">
          <Link to={`/racing/enter?race=${race.slug}`} className="stretched rounded-[4px] after:absolute after:inset-0 hov:text-sea">
            {race.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-[15px] text-muted">
          {race.classes}. {race.course}, {race.distance}.
        </p>
      </div>
      <div className="flex items-center gap-4 md:justify-end">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 md:flex-col md:items-end">
          {entered ? <Badge tone="sea">You’re entered</Badge> : <Badge tone={st.tone}>{st.label}</Badge>}
          {race.status !== 'closed' && <span className="text-[14px] text-muted">{race.status === 'open' ? `${left} places, ${money(race.fee)}` : `${money(race.fee)} entry`}</span>}
        </div>
        <ArrowUpRight aria-hidden className="size-5 text-ink transition-transform duration-(--duration-base) group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </article>
  )
}

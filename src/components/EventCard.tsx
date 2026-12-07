import { Link } from 'react-router'

import type { ClubEvent } from '../content'
import { money } from '../lib/format'
import { Badge } from './Badge'
import { DateBlock } from './DateBlock'
import { Photo } from './Photo'

export function EventCard({ event, booked }: { event: ClubEvent; booked?: boolean }) {
  const full = event.booked >= event.capacity
  return (
    <article className="group relative flex flex-col">
      <div className="relative">
        <Photo name={event.image} alt="" zoom className="aspect-[4/3] rounded-[18px]" />
        <div className="absolute top-4 left-4">
          <DateBlock iso={event.date} />
        </div>
        <div className="absolute top-4 right-4 flex gap-2">
          {booked ? <Badge tone="glass">Booked</Badge> : full ? <Badge tone="glass">Full</Badge> : null}
        </div>
      </div>
      <p className="mt-5 text-[14px] text-muted">
        {event.category}, {event.time}, {money(event.price)}
      </p>
      <h3 className="mt-1.5 text-[22px] leading-tight font-medium tracking-[-0.025em] text-ink">
        <Link to={`/events/${event.slug}`} className="stretched rounded-[4px] after:absolute after:inset-0 hov:text-sea">
          {event.title}
        </Link>
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{event.summary}</p>
    </article>
  )
}

import { useState } from 'react'

import { Container } from '../components/Container'
import { EventCard } from '../components/EventCard'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { Segmented } from '../components/Segmented'
import { events } from '../content'
import { useStore } from '../lib/store'
import { useTitle } from '../lib/useTitle'

const filters = ['All', 'Social', 'Racing', 'Learning', 'Family'] as const

export function Events() {
  useTitle('Events')
  const rsvps = useStore((s) => s.rsvps)
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const list = events.filter((e) => filter === 'All' || e.category === filter)
  return (
    <>
      <PageHero eyebrow="Events" title={{ sans: 'The club', serif: 'calendar' }} lead="Dinners, talks, courses and a summer gala. Members book for themselves and their guests." />
      <section className="py-20 lg:py-28" aria-label="Upcoming events">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <Segmented label="Filter events" options={filters} value={filter} onChange={setFilter} />
            <p className="text-[14px] text-muted" aria-live="polite">
              {list.length} upcoming {list.length === 1 ? 'event' : 'events'}
            </p>
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {list.map((e, i) => (
              <Reveal key={e.slug} delay={(i % 3) * 0.06}>
                <EventCard event={e} booked={rsvps.some((r) => r.event === e.slug)} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}

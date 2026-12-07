import { CalendarDays, Clock, MapPin, Ticket } from 'lucide-react'
import { useState } from 'react'
import { useParams } from 'react-router'

import { Alert } from '../components/Alert'
import { Badge } from '../components/Badge'
import { Button, ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { EventCard } from '../components/EventCard'
import { Input, Select } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { useToast } from '../components/Toast'
import { events } from '../content'
import { longDate, money } from '../lib/format'
import { now, update, useStore } from '../lib/store'
import { useForm } from '../lib/useForm'
import { useTitle } from '../lib/useTitle'
import { validateRsvp } from '../shared/validation'
import { NotFound } from './NotFound'

export function EventDetail() {
  const { slug } = useParams()
  const event = events.find((e) => e.slug === slug)
  if (!event) return <NotFound />
  return <EventView key={event.slug} slug={event.slug} />
}

function EventView({ slug }: { slug: string }) {
  const event = events.find((e) => e.slug === slug)!
  useTitle(event.title)
  const toast = useToast()
  const member = useStore((s) => s.member)
  const rsvps = useStore((s) => s.rsvps)
  const mine = rsvps.find((r) => r.event === slug)
  const full = event.booked >= event.capacity
  const form = useForm({ event: slug, name: member?.name ?? '', email: member?.email ?? '', guests: '2' }, validateRsvp, '/api/rsvps')
  const [ref, setRef] = useState('')
  const left = event.capacity - event.booked - (mine ? mine.guests : 0)

  return (
    <>
      <PageHero
        eyebrow={event.category}
        title={{ sans: event.title }}
        lead={event.summary}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Events', to: '/events' },
        ]}
      />
      <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_400px] lg:gap-16 lg:py-24">
        <div className="min-w-0">
          <Photo name={event.image} alt={event.title} className="aspect-[16/10] rounded-[22px]" eager />
          <div className="mt-10 max-w-2xl space-y-5 text-[18px] leading-relaxed text-ink-2">
            {event.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <aside className="h-fit rounded-[20px] border border-line bg-shell p-7 lg:sticky lg:top-28">
          <ul className="flex flex-col gap-3.5 text-[15px] text-ink-2">
            <li className="flex gap-3">
              <CalendarDays aria-hidden strokeWidth={1.5} className="size-5 text-sea" />
              {longDate(event.date)}
            </li>
            <li className="flex gap-3">
              <Clock aria-hidden strokeWidth={1.5} className="size-5 text-sea" />
              {event.time}
            </li>
            <li className="flex gap-3">
              <MapPin aria-hidden strokeWidth={1.5} className="size-5 text-sea" />
              {event.place}
            </li>
            <li className="flex gap-3">
              <Ticket aria-hidden strokeWidth={1.5} className="size-5 text-sea" />
              {money(event.price)}
              {event.price > 0 && ' a place'}
            </li>
          </ul>
          <div className="mt-7 border-t border-line pt-7">
            {mine ? (
              <div aria-live="polite">
                <Alert tone="success" title={`Booked for ${mine.guests} ${mine.guests === 1 ? 'person' : 'people'}`}>
                  Reference {ref || mine.reference}. Manage or cancel it in the members portal.
                </Alert>
                <ButtonLink to="/portal" variant="line" className="mt-5 w-full">
                  Open the portal
                </ButtonLink>
              </div>
            ) : full ? (
              <Alert tone="info" title="This event is full">
                The membership office keeps a waiting list. Write to us and we’ll let you know if a place opens.
              </Alert>
            ) : (
              <form
                ref={form.ref}
                noValidate
                onSubmit={(e) =>
                  form.submit(e, (data, v) => {
                    update((s) => ({ ...s, rsvps: [{ reference: data.reference, event: slug, guests: Number(v.guests), createdAt: now() }, ...s.rsvps] }))
                    setRef(data.reference)
                    toast('Your places are booked')
                  })
                }
                className="flex flex-col gap-5"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-[20px] font-medium tracking-[-0.02em] text-ink">Book places</h2>
                  <Badge tone={left < 20 ? 'brass' : 'sea'}>{left} left</Badge>
                </div>
                {form.formError && <Alert tone="error" title={form.formError} />}
                <Input label="Name" autoComplete="name" {...form.bind('name')} />
                <Input label="Email" type="email" autoComplete="email" {...form.bind('email')} />
                <Select label="Places" options={['1', '2', '3', '4', '5', '6']} {...form.bind('guests')} />
                <Button type="submit" variant="ink" size="lg" loading={form.status === 'submitting'}>
                  {event.price ? `Book for ${money(event.price * Number(form.values.guests || 1))}` : 'Book free places'}
                </Button>
              </form>
            )}
          </div>
        </aside>
      </Container>
      <section className="border-t border-line bg-shell py-20" aria-labelledby="more-title">
        <Container>
          <h2 id="more-title" className="text-[28px] font-medium tracking-[-0.03em] text-ink">
            More <span className="font-serif font-normal text-sea italic">at the club</span>
          </h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {events
              .filter((e) => e.slug !== slug)
              .slice(0, 3)
              .map((e) => (
                <EventCard key={e.slug} event={e} booked={rsvps.some((r) => r.event === e.slug)} />
              ))}
          </div>
        </Container>
      </section>
    </>
  )
}

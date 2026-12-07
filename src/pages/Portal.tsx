import { Anchor, CalendarHeart, FileText, LogOut, Sailboat } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router'

import { Alert } from '../components/Alert'
import { Badge } from '../components/Badge'
import { Button, ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { Input } from '../components/Field'
import { Monogram } from '../components/Logo'
import { Modal } from '../components/Modal'
import { PageHero } from '../components/PageHero'
import { useToast } from '../components/Toast'
import { events, portal, races } from '../content'
import { longDate } from '../lib/format'
import { update, useStore, type Member, type State } from '../lib/store'
import { useForm } from '../lib/useForm'
import { useTitle } from '../lib/useTitle'
import { validateSignIn } from '../shared/validation'

type ListKey = 'entries' | 'rsvps' | 'berths' | 'applications'

export function Portal() {
  useTitle('Members portal')
  const member = useStore((s) => s.member)
  return member ? <Dashboard member={member} /> : <SignIn />
}

function SignIn() {
  const toast = useToast()
  const form = useForm<{ email: string; memberNumber: string }, { ok: true; reference: string; member: Member }>({ email: '', memberNumber: '' }, validateSignIn, '/api/portal/sign-in')
  return (
    <>
      <PageHero eyebrow="Members" title={portal.title} lead={portal.lead} />
      <Container className="grid gap-12 py-16 lg:grid-cols-[440px_1fr] lg:gap-20 lg:py-24">
        <form
          ref={form.ref}
          noValidate
          onSubmit={(e) =>
            form.submit(e, (data) => {
              update((s) => ({ ...s, member: data.member }))
              toast('Welcome back aboard')
            })
          }
          className="flex h-fit flex-col gap-6 rounded-[22px] border border-line bg-shell p-8"
        >
          <h2 className="text-[24px] font-medium tracking-[-0.025em] text-ink">Sign in</h2>
          {form.formError && <Alert tone="error" title={form.formError} />}
          <Input label="Email" type="email" autoComplete="email" {...form.bind('email')} />
          <Input label="Member number" placeholder="HC-1924" autoCapitalize="characters" hint={portal.demoHint} {...form.bind('memberNumber')} />
          <Button type="submit" variant="ink" size="lg" loading={form.status === 'submitting'}>
            Sign in
          </Button>
          <p className="text-[14px] text-muted">
            Not a member yet?{' '}
            <Link to="/membership/apply" className="rounded-[4px] font-medium text-sea underline underline-offset-4">
              Apply to join
            </Link>
          </p>
        </form>
        <ul className="grid h-fit gap-6 sm:grid-cols-2">
          {[
            { icon: Sailboat, t: 'Race entries', b: 'See every entry, its status and the race office’s notes.' },
            { icon: CalendarHeart, t: 'Bookings', b: 'Dinners, courses and the gala, with guests.' },
            { icon: Anchor, t: 'Berths', b: 'Requests for visitor, seasonal and annual berths.' },
            { icon: FileText, t: 'Applications', b: 'Track a membership application through the committee.' },
          ].map(({ icon: Icon, t, b }) => (
            <li key={t} className="border-t border-line-strong pt-5">
              <Icon aria-hidden strokeWidth={1.5} className="size-6 text-sea" />
              <h3 className="mt-4 text-[19px] font-medium tracking-[-0.02em] text-ink">{t}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{b}</p>
            </li>
          ))}
        </ul>
      </Container>
    </>
  )
}

function Section({ title, count, children }: { title: string; count: number; children: ReactNode }) {
  return (
    <section aria-label={title} className="flex flex-col gap-5">
      <h2 className="flex items-center gap-3 text-[22px] font-medium tracking-[-0.025em] text-ink">
        {title}
        <Badge tone="neutral">{count}</Badge>
      </h2>
      {children}
    </section>
  )
}

function Row({ title, meta, badge, onCancel }: { title: string; meta: string; badge?: ReactNode; onCancel: () => void }) {
  return (
    <li className="flex flex-col gap-4 rounded-[16px] border border-line bg-shell p-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-[17px] font-medium tracking-[-0.015em] text-ink">{title}</p>
        <p className="mt-1 text-[14px] text-muted">{meta}</p>
      </div>
      <div className="flex items-center gap-3">
        {badge}
        <Button variant="line" size="sm" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </li>
  )
}

function Dashboard({ member }: { member: Member }) {
  const toast = useToast()
  const { entries, rsvps, berths, applications } = useStore((s) => s) as State
  const [pending, setPending] = useState<{ key: ListKey; reference: string; label: string } | null>(null)
  const first = member.name.split(' ')[0]
  const display = first.charAt(0).toUpperCase() + first.slice(1)

  function confirm() {
    if (!pending) return
    const { key, reference, label } = pending
    update((s) => ({ ...s, [key]: (s[key] as { reference: string }[]).filter((x) => x.reference !== reference) }))
    setPending(null)
    toast(`${label} cancelled`)
  }

  return (
    <>
      <PageHero eyebrow={`Member ${member.number}`} title={{ sans: 'Good to see you,', serif: display }} lead="Everything you’ve entered, booked and requested, kept in this browser.">
        <ButtonLink to="/racing/enter" variant="solid" size="lg">
          Enter a race
        </ButtonLink>
        <ButtonLink to="/events" variant="outline" size="lg">
          Book an event
        </ButtonLink>
      </PageHero>
      <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_340px] lg:gap-16 lg:py-24">
        <div className="flex min-w-0 flex-col gap-14">
          <Section title="Race entries" count={entries.length}>
            {entries.length ? (
              <ul className="flex flex-col gap-3">
                {entries.map((e) => {
                  const race = races.find((r) => r.slug === e.race)
                  return (
                    <Row
                      key={e.reference}
                      title={`${e.yachtName}, ${race?.name ?? e.race}`}
                      meta={`${race?.dates ?? ''}. ${e.sailNumber}, ${e.raceClass}. Ref ${e.reference}`}
                      badge={<Badge tone={e.waitlist ? 'brass' : 'success'}>{e.waitlist ? 'Waiting list' : 'Entered'}</Badge>}
                      onCancel={() => setPending({ key: 'entries', reference: e.reference, label: 'Race entry' })}
                    />
                  )
                })}
              </ul>
            ) : (
              <EmptyState icon={Sailboat} title="No race entries" body="Enter a race and it will appear here with its status." action={<ButtonLink to="/racing" variant="ink">See the race calendar</ButtonLink>} />
            )}
          </Section>

          <Section title="Event bookings" count={rsvps.length}>
            {rsvps.length ? (
              <ul className="flex flex-col gap-3">
                {rsvps.map((r) => {
                  const ev = events.find((x) => x.slug === r.event)
                  return (
                    <Row
                      key={r.reference}
                      title={ev?.title ?? r.event}
                      meta={`${ev ? longDate(ev.date) : ''}, ${r.guests} ${r.guests === 1 ? 'place' : 'places'}. Ref ${r.reference}`}
                      onCancel={() => setPending({ key: 'rsvps', reference: r.reference, label: 'Booking' })}
                    />
                  )
                })}
              </ul>
            ) : (
              <EmptyState icon={CalendarHeart} title="No bookings" body="Book places at a dinner, course or the summer gala." action={<ButtonLink to="/events" variant="ink">Browse events</ButtonLink>} />
            )}
          </Section>

          <Section title="Berth requests" count={berths.length}>
            {berths.length ? (
              <ul className="flex flex-col gap-3">
                {berths.map((b) => (
                  <Row
                    key={b.reference}
                    title={`${b.yachtName}, ${b.loa} m`}
                    meta={`${b.type}, from ${longDate(b.arrival)} for ${b.nights} nights. Ref ${b.reference}`}
                    badge={<Badge tone="sea">Requested</Badge>}
                    onCancel={() => setPending({ key: 'berths', reference: b.reference, label: 'Berth request' })}
                  />
                ))}
              </ul>
            ) : (
              <EmptyState icon={Anchor} title="No berth requests" body="Ask the harbour office for a visitor, seasonal or annual berth." action={<ButtonLink to="/marina" variant="ink">Request a berth</ButtonLink>} />
            )}
          </Section>

          {applications.length > 0 && (
            <Section title="Applications" count={applications.length}>
              <ul className="flex flex-col gap-3">
                {applications.map((a) => (
                  <Row
                    key={a.reference}
                    title={`${a.tier} membership for ${a.name}`}
                    meta={`Sent ${longDate(a.createdAt.slice(0, 10))}. Ref ${a.reference}`}
                    badge={<Badge tone="brass">With the committee</Badge>}
                    onCancel={() => setPending({ key: 'applications', reference: a.reference, label: 'Application' })}
                  />
                ))}
              </ul>
            </Section>
          )}
        </div>

        <aside className="flex h-fit flex-col gap-6 lg:sticky lg:top-28">
          <div className="on-sea relative overflow-hidden rounded-[22px] bg-navy p-7 text-foam shadow-float">
            <div aria-hidden className="absolute -right-6 -bottom-10 text-foam/10">
              <Monogram className="text-[180px]" />
            </div>
            <p className="text-[14px] text-mist">Member card</p>
            <p className="mt-8 text-[24px] font-medium tracking-[-0.02em] capitalize">{member.name}</p>
            <p className="mt-1 text-[15px] text-mist">{member.email}</p>
            <p className="mt-8 font-serif text-[28px] italic">{member.number}</p>
          </div>
          <Button
            variant="line"
            icon={<LogOut aria-hidden className="size-4" />}
            onClick={() => {
              update((s) => ({ ...s, member: null }))
              toast('Signed out')
            }}
          >
            Sign out
          </Button>
        </aside>
      </Container>

      <Modal
        open={!!pending}
        onClose={() => setPending(null)}
        title={`Cancel this ${pending?.label.toLowerCase() ?? 'item'}?`}
        footer={
          <>
            <Button variant="line" onClick={() => setPending(null)} data-autofocus>
              Keep it
            </Button>
            <Button variant="ink" onClick={confirm}>
              Yes, cancel
            </Button>
          </>
        }
      >
        The club will be told, and the place offered to the next person on the list. Reference {pending?.reference}.
      </Modal>
    </>
  )
}

import { CalendarDays, Flag, Ruler } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router'

import { Alert } from '../components/Alert'
import { Badge } from '../components/Badge'
import { Button, ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { Checkbox, Input, Select } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { raceStatus } from '../components/RaceRow'
import { useToast } from '../components/Toast'
import { raceClasses, races } from '../content'
import { money } from '../lib/format'
import { now, update, useStore } from '../lib/store'
import { useForm } from '../lib/useForm'
import { useTitle } from '../lib/useTitle'
import { validateRaceEntry } from '../shared/validation'

const enterable = races.filter((r) => r.status !== 'closed')

export function RaceEntry() {
  useTitle('Enter a race')
  const [params] = useSearchParams()
  const toast = useToast()
  const member = useStore((s) => s.member)
  const entries = useStore((s) => s.entries)
  const initialRace = enterable.find((r) => r.slug === params.get('race'))?.slug ?? 'spring-regatta'
  const initial = { race: initialRace, yachtName: '', sailNumber: '', raceClass: '', loa: '', skipper: member?.name ?? '', email: member?.email ?? '', crew: '', agree: false }
  const form = useForm<typeof initial, { ok: true; reference: string; waitlist: boolean }>(initial, validateRaceEntry, '/api/race-entries')
  const [done, setDone] = useState<{ reference: string; waitlist: boolean; race: string } | null>(null)
  const race = races.find((r) => r.slug === form.values.race)
  const already = entries.filter((e) => e.race === form.values.race)
  const left = race ? Math.max(race.capacity - race.entries, 0) : 0

  return (
    <>
      <PageHero
        eyebrow="Race entry"
        title={{ sans: 'Join the', serif: 'start line' }}
        lead="Enter your yacht in one step. The race office confirms every entry by email within two working days."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Racing', to: '/racing' },
        ]}
      />
      <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_380px] lg:gap-16 lg:py-24">
        {done ? (
          <div className="min-w-0" aria-live="polite">
            <Alert tone="success" title={done.waitlist ? 'You’re on the waiting list' : 'Entry received'}>
              {done.waitlist
                ? `The race is full. We’ll offer you a place in order if one opens. Reference ${done.reference}.`
                : `${races.find((r) => r.slug === done.race)?.name}: the race office will confirm by email. Reference ${done.reference}.`}
            </Alert>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/portal" variant="ink">
                See my entries
              </ButtonLink>
              <Button
                variant="line"
                onClick={() => {
                  form.reset()
                  setDone(null)
                }}
              >
                Enter another yacht
              </Button>
            </div>
          </div>
        ) : (
          <form
            ref={form.ref}
            noValidate
            className="min-w-0"
            onSubmit={(e) =>
              form.submit(e, (data, v) => {
                update((s) => ({
                  ...s,
                  entries: [{ reference: data.reference, race: v.race, yachtName: v.yachtName, sailNumber: v.sailNumber.toUpperCase(), raceClass: v.raceClass, waitlist: data.waitlist, createdAt: now() }, ...s.entries],
                }))
                setDone({ reference: data.reference, waitlist: data.waitlist, race: v.race })
                toast(data.waitlist ? 'Added to the waiting list' : 'Entry sent to the race office')
              })
            }
          >
            {form.formError && <Alert tone="error" title={form.formError} className="mb-8" />}
            {already.length > 0 && (
              <Alert tone="info" title={`You’ve already entered ${already.map((a) => a.yachtName).join(', ')} in this race.`} className="mb-8">
                You can enter another yacht below.
              </Alert>
            )}
            <fieldset className="grid gap-6 sm:grid-cols-2">
              <legend className="mb-6 text-[22px] font-medium tracking-[-0.025em] text-ink">The race</legend>
              <Select label="Race" wrapClassName="sm:col-span-2" options={enterable.map((r) => ({ value: r.slug, label: `${r.name}, ${r.dates}` }))} {...form.bind('race')} />
              <Select label="Class" options={raceClasses} placeholder="Choose a class" {...form.bind('raceClass')} />
              <Input label="Crew, including skipper" inputMode="numeric" placeholder="8" {...form.bind('crew')} />
            </fieldset>
            <fieldset className="mt-12 grid gap-6 sm:grid-cols-2">
              <legend className="mb-6 text-[22px] font-medium tracking-[-0.025em] text-ink">The yacht</legend>
              <Input label="Yacht name" {...form.bind('yachtName')} />
              <Input label="Sail number" placeholder="FRA 1924" autoCapitalize="characters" {...form.bind('sailNumber')} />
              <Input label="Length overall (metres)" inputMode="decimal" placeholder="18.3" {...form.bind('loa')} />
            </fieldset>
            <fieldset className="mt-12 grid gap-6 sm:grid-cols-2">
              <legend className="mb-6 text-[22px] font-medium tracking-[-0.025em] text-ink">The skipper</legend>
              <Input label="Skipper’s name" autoComplete="name" {...form.bind('skipper')} />
              <Input label="Email" type="email" autoComplete="email" {...form.bind('email')} />
            </fieldset>
            <Checkbox className="mt-10" label="I have read the notice of race and will race under its rules." {...form.bindCheck('agree')} />
            <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-line pt-6">
              <Button type="submit" variant="ink" size="lg" loading={form.status === 'submitting'}>
                {race?.status === 'waitlist' ? 'Join the waiting list' : 'Send entry'}
              </Button>
              {race && <p className="text-[14px] text-muted">Entry fee {money(race.fee)}, paid on confirmation</p>}
            </div>
          </form>
        )}
        <aside className="h-fit overflow-hidden rounded-[20px] border border-line bg-shell lg:sticky lg:top-28">
          {race && (
            <>
              <Photo name={race.image} alt="" className="aspect-[16/10]" />
              <div className="p-7">
                <Badge tone={raceStatus[race.status].tone}>{raceStatus[race.status].label}</Badge>
                <h2 className="mt-4 text-[24px] font-medium tracking-[-0.025em] text-ink">{race.name}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{race.summary}</p>
                <ul className="mt-6 flex flex-col gap-3 border-t border-line pt-6 text-[15px] text-ink-2">
                  <li className="flex gap-3">
                    <CalendarDays aria-hidden strokeWidth={1.5} className="size-5 text-sea" />
                    {race.dates}
                  </li>
                  <li className="flex gap-3">
                    <Ruler aria-hidden strokeWidth={1.5} className="size-5 text-sea" />
                    {race.course}, {race.distance}
                  </li>
                  <li className="flex gap-3">
                    <Flag aria-hidden strokeWidth={1.5} className="size-5 text-sea" />
                    {race.status === 'open' ? `${left} of ${race.capacity} places left` : `${race.capacity} places, all taken`}
                  </li>
                </ul>
                {race.status === 'open' && (
                  <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-sand-2" role="img" aria-label={`${race.entries} of ${race.capacity} places taken`}>
                    <div className="h-full rounded-full bg-sea" style={{ width: `${(race.entries / race.capacity) * 100}%` }} />
                  </div>
                )}
              </div>
            </>
          )}
        </aside>
      </Container>
    </>
  )
}

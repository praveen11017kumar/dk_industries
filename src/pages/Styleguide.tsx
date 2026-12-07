import { ArrowRight, CalendarDays, MapPin, Sailboat } from 'lucide-react'
import { useState, type ReactNode } from 'react'

import { Accordion } from '../components/Accordion'
import { Alert } from '../components/Alert'
import { ArticleCard } from '../components/ArticleCard'
import { Badge, type BadgeTone } from '../components/Badge'
import { Button, type ButtonVariant } from '../components/Button'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { EventCard } from '../components/EventCard'
import { Checkbox, Input, Select, Textarea } from '../components/Field'
import { Headline } from '../components/Headline'
import { InfoChip } from '../components/InfoChip'
import { Monogram } from '../components/Logo'
import { Modal } from '../components/Modal'
import { PageHero } from '../components/PageHero'
import { RaceRow } from '../components/RaceRow'
import { Seascape } from '../components/Seascape'
import { Segmented } from '../components/Segmented'
import { Stat } from '../components/Stat'
import { Stepper } from '../components/Stepper'
import { TierCard } from '../components/TierCard'
import { useToast } from '../components/Toast'
import { articles, events, images, membershipFaq, races, styleguide, tiers } from '../content'
import { cx } from '../lib/cx'
import { useTitle } from '../lib/useTitle'

const states = [
  { label: 'Default', force: undefined },
  { label: 'Hover', force: 'hover' },
  { label: 'Focus', force: 'focus' },
  { label: 'Pressed', force: 'pressed' },
] as const

function Block({ title, children, id }: { title: string; children: ReactNode; id: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="scroll-mt-28 border-t border-line py-14">
      <h2 id={`${id}-t`} className="text-[26px] font-medium tracking-[-0.03em] text-ink">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  )
}

function Label({ children }: { children: ReactNode }) {
  return <p className="mb-3 text-[13px] text-muted">{children}</p>
}

function ButtonMatrix({ variant, sea }: { variant: ButtonVariant; sea?: boolean }) {
  return (
    <div className={cx('relative overflow-hidden rounded-[18px] p-6', sea ? 'on-sea text-foam' : 'border border-line bg-shell')}>
      {sea && <Seascape vignette={false} />}
      <p className={cx('relative mb-4 text-[14px] font-medium', sea ? 'text-mist' : 'text-ink-2')}>{variant}</p>
      <div className="relative flex flex-wrap items-center gap-3">
        {states.map((s) => (
          <Button key={s.label} variant={variant} data-force={s.force}>
            {s.label}
          </Button>
        ))}
        <Button variant={variant} disabled>
          Disabled
        </Button>
        <Button variant={variant} loading>
          Loading
        </Button>
      </div>
    </div>
  )
}

export function Styleguide() {
  useTitle('Style guide')
  const toast = useToast()
  const [modal, setModal] = useState(false)
  const [seg, setSeg] = useState<'All' | 'Social' | 'Racing'>('All')
  const [replay, setReplay] = useState(0)
  const nav = ['Colour', 'Type', 'Spacing', 'Radii', 'Shadows', 'Motion', 'Buttons', 'Fields', 'Feedback', 'Navigation', 'Cards', 'Imagery']

  return (
    <>
      <PageHero eyebrow="Design system" title={{ sans: 'Harbourline', serif: 'style guide' }} lead="Every token and component on the site, rendered by the real components. Tokens live in src/styles.css; copy and data in src/content.ts." />
      <Container className="py-12 lg:py-16">
        <nav aria-label="Style guide sections" className="flex flex-wrap gap-2">
          {nav.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} className="inline-flex h-10 items-center rounded-[10px] border border-line-strong bg-shell px-4 text-[14px] text-ink-2 hov:border-ink-2">
              {n}
            </a>
          ))}
        </nav>

        <Block id="colour" title="Colour">
          <div className="flex flex-col gap-10">
            {styleguide.colours.map((g) => (
              <div key={g.group}>
                <Label>{g.group}</Label>
                <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                  {g.items.map(([name, hex]) => (
                    <li key={name} className="overflow-hidden rounded-[16px] border border-line bg-shell">
                      <div className="h-20" style={{ background: hex }} />
                      <div className="px-4 py-3">
                        <p className="text-[14px] font-medium text-ink">{name}</p>
                        <p className="text-[13px] text-muted uppercase tabular-nums">{hex}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Block>

        <Block id="type" title="Type">
          <p className="mb-8 max-w-2xl text-[15px] leading-relaxed text-muted">Inter Tight carries everything; Cormorant Garamond italic is the accent phrase inside a headline; Pinyon Script is reserved for the monogram.</p>
          <div className="flex flex-col divide-y divide-line">
            {styleguide.type.map((t) => (
              <div key={t.name} className="grid gap-3 py-6 md:grid-cols-[200px_1fr] md:items-baseline">
                <div>
                  <p className="text-[14px] font-medium text-ink">{t.name}</p>
                  <p className="text-[13px] text-muted">{t.note}</p>
                </div>
                <p className={cx('text-ink', t.cls)}>Race the bay</p>
              </div>
            ))}
            <div className="grid gap-3 py-6 md:grid-cols-[200px_1fr] md:items-baseline">
              <div>
                <p className="text-[14px] font-medium text-ink">Headline mix</p>
                <p className="text-[13px] text-muted">Headline component</p>
              </div>
              <Headline phrase={{ sans: 'Spring', serif: 'regatta.' }} className="text-title" />
            </div>
            <div className="grid gap-3 py-6 md:grid-cols-[200px_1fr] md:items-center">
              <div>
                <p className="text-[14px] font-medium text-ink">Monogram</p>
                <p className="text-[13px] text-muted">Pinyon Script</p>
              </div>
              <Monogram className="text-[72px] text-navy" />
            </div>
          </div>
        </Block>

        <Block id="spacing" title="Spacing">
          <ul className="flex flex-col gap-3">
            {styleguide.spacing.map((s) => (
              <li key={s} className="flex items-center gap-4">
                <span className="w-14 text-[13px] text-muted tabular-nums">{s} px</span>
                <span className="h-3 rounded-[3px] bg-sea" style={{ width: s * 2 }} />
              </li>
            ))}
          </ul>
        </Block>

        <Block id="radii" title="Radii">
          <p className="mb-6 text-[15px] text-muted">Every corner is a squircle.</p>
          <ul className="flex flex-wrap gap-6">
            {styleguide.radii.map(([n, r]) => (
              <li key={n} className="text-center">
                <div className="size-24 border border-sea bg-sea/8" style={{ borderRadius: r }} />
                <p className="mt-2 text-[13px] text-muted">
                  {n}, {r} px
                </p>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="shadows" title="Shadows">
          <ul className="grid gap-6 sm:grid-cols-3">
            {styleguide.shadows.map(([n, cls]) => (
              <li key={n} className={cx('grid h-32 place-items-center rounded-[18px] bg-shell text-[14px] text-ink-2', cls)}>
                {n}
              </li>
            ))}
          </ul>
        </Block>

        <Block id="motion" title="Motion">
          <div className="mb-6 flex flex-wrap items-center gap-4">
            <Button variant="ink" onClick={() => setReplay((r) => r + 1)}>
              Replay motion
            </Button>
            <p className="text-[14px] text-muted">Durations: fast 160 ms, base 300 ms, slow 800 ms. Ease-out-soft cubic-bezier(0.22, 1, 0.36, 1). All of it stops under reduced motion.</p>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {styleguide.motion.map((m) => (
              <li key={m.name} className="on-sea relative overflow-hidden rounded-[18px] p-5 text-foam">
                <Seascape vignette={false} />
                <div className="relative grid h-28 place-items-center">
                  {m.name === 'course' ? (
                    <svg key={replay} viewBox="0 0 200 60" className={cx('w-full text-foam/70', m.cls)} aria-hidden>
                      <path d="M4 4 C 30 56, 170 56, 196 4" fill="none" stroke="currentColor" strokeDasharray="6 5" />
                    </svg>
                  ) : (
                    <img key={replay} src={images.yacht} alt="" className={cx('w-40', m.cls)} />
                  )}
                </div>
                <p className="relative mt-3 text-[14px] font-medium">{m.name}</p>
                <p className="relative text-[13px] text-mist">
                  {m.token}. {m.note}
                </p>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="buttons" title="Buttons">
          <div className="grid gap-5 lg:grid-cols-2">
            <ButtonMatrix variant="solid" sea />
            <ButtonMatrix variant="glass" sea />
            <ButtonMatrix variant="outline" sea />
            <ButtonMatrix variant="ink" />
            <ButtonMatrix variant="line" />
            <div className="rounded-[18px] border border-line bg-shell p-6">
              <p className="mb-4 text-[14px] font-medium text-ink-2">ghost and sizes</p>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="ghost" className="text-sea" iconRight={<ArrowRight aria-hidden className="size-4" />}>
                  Ghost
                </Button>
                <Button variant="ghost" className="text-sea" data-force="hover">
                  Ghost hover
                </Button>
                <Button variant="ink" size="sm">
                  Small
                </Button>
                <Button variant="ink" size="md">
                  Medium
                </Button>
                <Button variant="ink" size="lg">
                  Large
                </Button>
              </div>
            </div>
          </div>
        </Block>

        <Block id="fields" title="Fields">
          <div className="grid gap-6 rounded-[18px] border border-line bg-shell p-6 sm:grid-cols-2 lg:grid-cols-3">
            <Input label="Default" placeholder="Yacht name" />
            <Input label="Hover" placeholder="Yacht name" data-force="hover" />
            <Input label="Focus" placeholder="Yacht name" data-force="focus" className="border-sea shadow-[0_0_0_3px_rgb(23_73_124_/_0.16)]" />
            <Input label="Filled, with hint" defaultValue="Albatross III" hint="As it appears on the IRC certificate." />
            <Input label="Error" defaultValue="FRA-19" error="Use a sail number like FRA 1924." />
            <Input label="Disabled" defaultValue="HC-1924" disabled />
            <Input label="Optional" optional placeholder="18.3" />
            <Select label="Select" options={['IRC 1', 'IRC 2', 'Classic']} defaultValue="IRC 1" />
            <Select label="Select, error" options={['IRC 1']} placeholder="Choose a class" defaultValue="" error="Choose a class." />
            <Textarea label="Textarea" placeholder="Anything else" wrapClassName="sm:col-span-2" />
            <div className="flex flex-col gap-2">
              <Checkbox label="Unchecked" />
              <Checkbox label="Checked" defaultChecked />
              <Checkbox label="Disabled" disabled />
              <Checkbox label="With error" error="Accept the notice of race to enter." />
            </div>
          </div>
        </Block>

        <Block id="feedback" title="Feedback">
          <div className="grid gap-4 lg:grid-cols-3">
            <Alert tone="success" title="Entry received">
              Reference ENT-4K2P9Q.
            </Alert>
            <Alert tone="error" title="We couldn’t reach the club">
              Check your connection and try again.
            </Alert>
            <Alert tone="info" title="This event is full" />
          </div>
          <div className="mt-6">
            <Label>Badges</Label>
            <div className="flex flex-wrap gap-2">
              {(['neutral', 'sea', 'success', 'brass', 'danger'] as BadgeTone[]).map((t) => (
                <Badge key={t} tone={t}>
                  {t}
                </Badge>
              ))}
              <span className="on-sea relative overflow-hidden rounded-[10px] p-2">
                <Seascape vignette={false} />
                <Badge tone="glass" className="relative">
                  glass
                </Badge>
              </span>
            </div>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div>
              <Label>Empty state</Label>
              <EmptyState icon={Sailboat} title="No race entries" body="Enter a race and it will appear here with its status." action={<Button variant="ink">See the race calendar</Button>} />
            </div>
            <div>
              <Label>Loading skeleton</Label>
              <div className="flex flex-col gap-3 rounded-[18px] border border-line bg-shell p-6" aria-hidden>
                <div className="skeleton aspect-[16/9] rounded-[14px]" />
                <div className="skeleton h-4 w-1/3 rounded-[4px]" />
                <div className="skeleton h-6 w-3/4 rounded-[4px]" />
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="ink" onClick={() => setModal(true)}>
              Open modal
            </Button>
            <Button variant="line" onClick={() => toast('Entry sent to the race office')}>
              Show success toast
            </Button>
            <Button variant="line" onClick={() => toast('Something went wrong', 'error')}>
              Show error toast
            </Button>
          </div>
          <Modal
            open={modal}
            onClose={() => setModal(false)}
            title="Cancel this booking?"
            footer={
              <>
                <Button variant="line" onClick={() => setModal(false)} data-autofocus>
                  Keep it
                </Button>
                <Button variant="ink" onClick={() => setModal(false)}>
                  Yes, cancel
                </Button>
              </>
            }
          >
            Focus is trapped inside; Escape closes it and returns focus to the button that opened it.
          </Modal>
        </Block>

        <Block id="navigation" title="Navigation">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <Label>Segmented filter</Label>
              <Segmented label="Example filter" options={['All', 'Social', 'Racing'] as const} value={seg} onChange={setSeg} />
            </div>
            <div>
              <Label>Stepper</Label>
              <Stepper steps={['Membership', 'About you', 'Your sailing', 'Review']} current={2} />
            </div>
            <div className="lg:col-span-2">
              <Label>Accordion</Label>
              <Accordion items={membershipFaq.slice(0, 3)} />
            </div>
            <div className="on-sea relative overflow-hidden rounded-[18px] p-6 lg:col-span-2">
              <Seascape vignette={false} />
              <div className="relative flex flex-wrap justify-between gap-4">
                <InfoChip icon={MapPin}>Baie des Pins, Riviera</InfoChip>
                <InfoChip icon={CalendarDays}>14 – 16, May</InfoChip>
              </div>
            </div>
          </div>
        </Block>

        <Block id="cards" title="Cards">
          <Label>Race row</Label>
          <div className="border-t border-line">
            <RaceRow race={races[2]} />
            <RaceRow race={races[1]} entered />
            <RaceRow race={races[5]} />
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <div>
              <Label>Event card</Label>
              <EventCard event={events[0]} />
            </div>
            <div>
              <Label>Event card, booked</Label>
              <EventCard event={events[1]} booked />
            </div>
            <div>
              <Label>Article card</Label>
              <ArticleCard article={articles[0]} />
            </div>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <TierCard tier={tiers[0]} />
            <TierCard tier={tiers[1]} />
            <div className="grid gap-6">
              <Stat value="320" label="Berths, up to 60 metres" />
              <div className="on-sea relative overflow-hidden rounded-[18px] p-6">
                <Seascape vignette={false} />
                <div className="relative">
                  <Stat value="42" label="Race days each season" tone="sea" />
                </div>
              </div>
            </div>
          </div>
        </Block>

        <Block id="imagery" title="Imagery">
          <p className="mb-6 max-w-2xl text-[15px] leading-relaxed text-muted">Generated placeholders. Replace the files in public/images, or point the `images` map in src/content.ts at your own photography.</p>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {Object.entries(images).map(([k, src]) => (
              <li key={k}>
                <div className={cx('aspect-[4/3] overflow-hidden rounded-[14px]', k === 'yacht' ? 'on-sea relative' : 'bg-sand-2')}>
                  {k === 'yacht' && <Seascape vignette={false} />}
                  <img src={src} alt="" loading="lazy" className={cx('relative size-full', k === 'yacht' ? 'object-contain p-4' : 'object-cover')} />
                </div>
                <p className="mt-2 text-[13px] text-muted">{k}</p>
              </li>
            ))}
          </ul>
        </Block>
      </Container>
    </>
  )
}

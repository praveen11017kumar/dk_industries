import { ArrowRight, Sailboat } from 'lucide-react'
import { useState } from 'react'

import { ButtonLink, buttonClass } from '../components/Button'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { RaceRow } from '../components/RaceRow'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { Segmented } from '../components/Segmented'
import { racingInfo, races, results } from '../content'
import { useStore } from '../lib/store'
import { useTitle } from '../lib/useTitle'

const filters = ['All races', 'Entries open', 'Waiting list', 'My entries'] as const

export function Racing() {
  useTitle('Racing')
  const entries = useStore((s) => s.entries)
  const [filter, setFilter] = useState<(typeof filters)[number]>('All races')
  const list = races.filter((r) =>
    filter === 'Entries open' ? r.status === 'open' : filter === 'Waiting list' ? r.status === 'waitlist' : filter === 'My entries' ? entries.some((e) => e.race === r.slug) : true,
  )

  return (
    <>
      <PageHero eyebrow="Racing" title={{ sans: 'Forty-two days', serif: 'on the start line' }} lead="Inshore series through the winter, coastal regattas in spring and summer, and one long night race to the lighthouse.">
        <ButtonLink to="/racing/enter" variant="solid" size="lg">
          Enter a race
        </ButtonLink>
        <a href="#results" className={buttonClass('outline', 'lg')}>
          Latest results
        </a>
      </PageHero>

      <section className="py-24 lg:py-32" aria-labelledby="calendar-title">
        <Container>
          <SectionHeading id="calendar-title" eyebrow="2026 – 27 season" title={{ sans: 'Race', serif: 'calendar' }} />
          <Segmented label="Filter races" options={filters} value={filter} onChange={setFilter} className="mt-10" />
          <div className="mt-8 border-t border-line">
            {list.map((r) => (
              <RaceRow key={r.slug} race={r} entered={entries.some((e) => e.race === r.slug)} />
            ))}
          </div>
          {!list.length && (
            <div className="mt-8">
              <EmptyState
                icon={Sailboat}
                title="No entries yet"
                body="When you enter a race it appears here, and in your members portal."
                action={
                  <ButtonLink to="/racing/enter" variant="ink">
                    Enter a race
                  </ButtonLink>
                }
              />
            </div>
          )}
        </Container>
      </section>

      <section id="results" className="scroll-mt-24 border-y border-line bg-shell py-24 lg:py-32" aria-labelledby="results-title">
        <Container className="grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div className="min-w-0">
            <SectionHeading id="results-title" eyebrow="Results" title={{ sans: 'Spring regatta', serif: '2026' }} />
            <div className="mt-10 overflow-x-auto rounded-[18px] border border-line" tabIndex={0} role="region" aria-label="Results table">
              <table className="w-full min-w-[560px] text-left text-[15px]">
                <caption className="sr-only">{results.title}</caption>
                <thead className="bg-sand text-[13px] text-muted">
                  <tr>
                    {['Pos', 'Yacht', 'Sail no.', 'Class', 'Skipper', 'Points'].map((h) => (
                      <th key={h} scope="col" className="px-5 py-3.5 font-medium">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {results.rows.map((r) => (
                    <tr key={r.sail} className="hov:bg-sand/60">
                      <td className="px-5 py-4 font-serif text-[20px] text-sea italic">{r.pos}</td>
                      <th scope="row" className="px-5 py-4 font-medium text-ink">
                        {r.yacht}
                      </th>
                      <td className="px-5 py-4 text-muted tabular-nums">{r.sail}</td>
                      <td className="px-5 py-4 text-muted">{r.cls}</td>
                      <td className="px-5 py-4 text-muted">{r.skipper}</td>
                      <td className="px-5 py-4 text-ink tabular-nums">{r.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Reveal>
            <Photo name="sailing" alt="A yacht flying a white spinnaker, seen from above" className="aspect-square rounded-[22px]" />
          </Reveal>
        </Container>
      </section>

      <section className="py-24 lg:py-32" aria-labelledby="info-title">
        <Container>
          <SectionHeading
            id="info-title"
            eyebrow="For competitors"
            title={{ sans: 'Before the', serif: 'warning signal' }}
            action={
              <ButtonLink to="/contact" variant="line" iconRight={<ArrowRight aria-hidden className="size-4" />}>
                Ask the race office
              </ButtonLink>
            }
          />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {racingInfo.map((r) => (
              <div key={r.title} className="border-t border-line-strong pt-5">
                <h3 className="text-[19px] font-medium tracking-[-0.02em] text-ink">{r.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{r.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}

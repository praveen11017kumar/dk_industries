import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

import { ArticleCard } from '../components/ArticleCard'
import { ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { CtaBand } from '../components/CtaBand'
import { Eyebrow } from '../components/Eyebrow'
import { EventCard } from '../components/EventCard'
import { Photo } from '../components/Photo'
import { RaceRow } from '../components/RaceRow'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { Stat } from '../components/Stat'
import { TierCard } from '../components/TierCard'
import { articles, clubLife, events, intro, races, tiers } from '../content'
import { useStore } from '../lib/store'
import { useTitle } from '../lib/useTitle'
import { Hero } from '../sections/Hero'
import { TopCarousel } from '../sections/TopCarousel'

export function Home() {
  useTitle()
  const entries = useStore((s) => s.entries)
  const rsvps = useStore((s) => s.rsvps)
  return (
    <>
      <Hero />
      <TopCarousel />

      <section aria-labelledby="intro-title" className="py-24 lg:py-32">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
            <Reveal>
              <Eyebrow>{intro.eyebrow}</Eyebrow>
              <h2 id="intro-title" className="mt-5 text-title font-medium tracking-[-0.035em] text-ink">
                {intro.title[0]} <span className="font-serif font-normal text-sea italic">{intro.title[1]}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:pt-12">
              <p className="text-[19px] leading-relaxed text-ink-2">{intro.body}</p>
              <ButtonLink to="/about" variant="ghost" className="mt-6 text-sea" iconRight={<ArrowRight aria-hidden className="size-4" />}>
                The club’s story
              </ButtonLink>
            </Reveal>
          </div>
          <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {intro.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <Stat {...s} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="racing-title" className="border-t border-line bg-shell py-24 lg:py-32">
        <Container>
          <SectionHeading
            id="racing-title"
            eyebrow="Racing"
            title={{ sans: 'The season’s', serif: 'race calendar' }}
            action={
              <ButtonLink to="/racing" variant="line" iconRight={<ArrowRight aria-hidden className="size-4" />}>
                All races and results
              </ButtonLink>
            }
          />
          <div className="mt-14 grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <Photo name="regatta" alt="Racing yachts heeling under full sail during the spring regatta" className="aspect-[4/5] rounded-[22px]" />
              <p className="mt-4 text-[14px] text-muted">The first beat of the spring regatta, under the cliffs at Pointe Rouge.</p>
            </Reveal>
            <div className="border-t border-line">
              {races.slice(0, 5).map((r) => (
                <RaceRow key={r.slug} race={r} entered={entries.some((e) => e.race === r.slug)} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="life-title" className="py-24 lg:py-32">
        <Container>
          <SectionHeading id="life-title" eyebrow="Club life" title={{ sans: 'Ashore and', serif: 'afloat' }} body="Everything a member needs between races, on one quay." />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {clubLife.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <Link to={c.to} className="group block rounded-[22px]">
                  <Photo name={c.image} alt="" zoom className="aspect-[3/4] rounded-[22px]" />
                  <h3 className="mt-6 flex items-center justify-between text-[24px] font-medium tracking-[-0.025em] text-ink">
                    {c.title}
                    <ArrowRight aria-hidden className="size-5 transition-transform duration-(--duration-base) group-hover:translate-x-1" />
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.body}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="tiers-title" className="border-y border-line bg-sand-2/60 py-24 lg:py-32">
        <Container>
          <SectionHeading
            id="tiers-title"
            eyebrow="Membership"
            title={{ sans: 'Join the', serif: 'club' }}
            body="Three ways to belong, with or without a yacht. Find the membership that suits your time on the water."
            action={
              <ButtonLink to="/membership" variant="line" iconRight={<ArrowRight aria-hidden className="size-4" />}>
                How membership works
              </ButtonLink>
            }
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {tiers.map((t, i) => (
              <Reveal key={t.id} delay={i * 0.08} className="flex">
                <TierCard tier={t} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="events-title" className="py-24 lg:py-32">
        <Container>
          <SectionHeading
            id="events-title"
            eyebrow="Events"
            title={{ sans: 'At the', serif: 'clubhouse' }}
            action={
              <ButtonLink to="/events" variant="line" iconRight={<ArrowRight aria-hidden className="size-4" />}>
                Full calendar
              </ButtonLink>
            }
          />
          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {events.slice(0, 3).map((e, i) => (
              <Reveal key={e.slug} delay={i * 0.08}>
                <EventCard event={e} booked={rsvps.some((r) => r.event === e.slug)} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="products-title" className="border-t border-line bg-shell py-24 lg:py-32">
        <Container>
          <SectionHeading
            id="products-title"
            eyebrow="Products"
            title={{ sans: 'Our Products of', serif: 'Lime' }}
            action={
              <ButtonLink to="/products" variant="line" iconRight={<ArrowRight aria-hidden className="size-4" />}>
                All products
              </ButtonLink>
            }
          />
          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {articles.slice(0, 3).map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.08}>
                <ArticleCard article={a} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  )
}

import { ArrowRight, BadgeCheck, Ban, CircleDollarSign, Clock3, ShieldCheck, UsersRound } from 'lucide-react'
import { Link } from 'react-router'

import { ArticleCard } from '../components/ArticleCard'
import { ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { CtaBand } from '../components/CtaBand'
import { Eyebrow } from '../components/Eyebrow'
import { EventCard } from '../components/EventCard'
import { Headline } from '../components/Headline'
import { Photo } from '../components/Photo'
import { RaceRow } from '../components/RaceRow'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { Stat } from '../components/Stat'
import { articles, clubLife, events, intro, races } from '../content'
import { useStore } from '../lib/store'
import { useTitle } from '../lib/useTitle'
import { Hero } from '../sections/Hero'
import { TopCarousel } from '../sections/TopCarousel'

const reasonsToChooseUs = [
  { icon: BadgeCheck, title: 'Best Quality Product', body: 'We believe in delivering high-quality products.' },
  { icon: Ban, title: 'No Child Labor', body: 'We do not condone child labour.' },
  { icon: CircleDollarSign, title: 'Competitive Price', body: 'We offer very competitive pricing.' },
  { icon: UsersRound, title: 'Customer Satisfaction', body: 'Our top priority is customer satisfaction.' },
  { icon: Clock3, title: 'On-time Delivery', body: 'We believe in efficient and on-time delivery.' },
  { icon: ShieldCheck, title: 'Health & Safety', body: 'We prioritize the health and safety of our employees.' },
]

export function Home() {
  useTitle()
  const entries = useStore((s) => s.entries)
  const rsvps = useStore((s) => s.rsvps)
  return (
    <>
      <Hero />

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

      <section aria-labelledby="process-title" className="border-t border-line bg-shell pt-0 pb-0">
        <Reveal className="relative">
          <Photo
            name="lime_production_process"
            alt="Lime production process diagram showing raw material sourcing, crushing and screening, calcination, quicklime production, hydration, classification, packaging, quality control, and dispatch"
            className="aspect-[810/478]"
          />
          <div className="absolute left-5 top-5 z-10 max-w-[420px] md:left-12 md:top-10">
            <Eyebrow>How we work</Eyebrow>
            <Headline
              id="process-title"
              phrase={{ sans: 'From limestone', serif: 'to lime' }}
              className="mt-2 text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.05]"
            />
          </div>
        </Reveal>
      </section>

      <TopCarousel />

      <section aria-labelledby="why-choose-us-title" className="border-t border-line bg-sand">
        <div className="grid lg:grid-cols-2">
          <div className="flex items-center px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-20">
            <div className="mx-auto w-full max-w-[620px]">
              <h2 id="why-choose-us-title" className="text-title font-medium tracking-[-0.035em] text-ink">
                Why choose us?
              </h2>
              <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-7 sm:gap-x-8">
                {reasonsToChooseUs.map(({ icon: Icon, title, body }, i) => (
                  <Reveal key={title} delay={i * 0.05} className="text-center">
                    <Icon aria-hidden className="mx-auto size-9 text-brass" strokeWidth={1.6} />
                    <h3 className="mt-3 text-[15px] font-medium text-ink">{title}</h3>
                    <p className="mt-1 text-[14px] leading-relaxed text-muted">{body}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
          <Reveal className="relative min-h-[320px] sm:min-h-[420px] lg:min-h-[600px]">
            <div className="absolute inset-0">
              <Photo
                name="logistics"
                alt="Lime products being loaded onto transport trucks at the manufacturing facility"
                className="size-full"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="racing-title" className="border-t border-line bg-shell pt-0 pb-24 lg:pb-32">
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

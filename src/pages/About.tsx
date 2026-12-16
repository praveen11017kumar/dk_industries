import { Accordion } from '../components/Accordion'
import { Container } from '../components/Container'
import { CtaBand } from '../components/CtaBand'
import { Eyebrow } from '../components/Eyebrow'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { Stat } from '../components/Stat'
import { about, contact, intro } from '../content'
import { useTitle } from '../lib/useTitle'

export function About() {
  useTitle('About club')
  return (
    <>
      <PageHero eyebrow="About club" title={about.title} lead={about.lead} />

      <section className="py-24 lg:py-32" aria-labelledby="story-title">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <Photo name="lounge" alt="The club lounge with navy armchairs, half-hull models and harbour views" className="aspect-[5/4] rounded-[22px]" eager />
          </Reveal>
          <div>
            <Eyebrow>Our story</Eyebrow>
            <h2 id="story-title" className="mt-5 text-title font-medium tracking-[-0.035em] text-ink">
              From a Sunday race <span className="font-serif font-normal text-sea italic">to a centenary</span>
            </h2>
            <ol className="mt-10 border-l border-line-strong">
              {about.timeline.map((t) => (
                  <li key={t.year} className="relative pb-8 pl-8 last:pb-0">
                    <span aria-hidden className="round absolute top-1.5 -left-[5px] size-[9px] rounded-full bg-sea" />
                    <p className="text-[15px] font-medium text-sea">{t.year}</p>
                    <p className="mt-1 text-[17px] leading-relaxed text-ink-2">{t.text}</p>
                  </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-shell py-24 lg:py-32" aria-labelledby="facilities-title">
        <Container>
          <SectionHeading id="facilities-title" eyebrow="The clubhouse" title={{ sans: 'Rooms for', serif: 'every hour' }} body="Built in 1931 on the old customs quay, and still the centre of club life." />
          <div className="mt-14 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <Photo name="rock_quarry" alt="The clubhouse terrace at dusk, set for dinner above the harbour" className="aspect-[16/11] rounded-[22px]" />
            <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {about.facilities.map((f) => (
                <div key={f.title} className="border-t border-line-strong pt-5">
                  <h3 className="text-[19px] font-medium tracking-[-0.02em] text-ink">{f.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-3">
            {intro.stats.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 lg:py-32" aria-labelledby="committee-title">
        <Container>
          <SectionHeading id="committee-title" eyebrow="The committee" title={{ sans: 'Run by', serif: 'its members' }} body="Elected every March at the annual general meeting. Any member may stand." />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[22px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {about.committee.map((m) => (
              <li key={m.role} className="bg-sand p-8">
                <p className="text-[14px] text-muted">{m.role}</p>
                <p className="mt-2 text-[22px] font-medium tracking-[-0.02em] text-ink">{m.name}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-y border-line bg-shell py-20 lg:py-28" aria-labelledby="faq-title">
        <Container>
          <SectionHeading
            id="faq-title"
            eyebrow="FAQs"
            title={{ sans: 'Frequently asked', serif: 'questions' }}
            body="The questions the harbour office is asked most. Choose one to read the answer; if yours is not here, send us a message."
          />
          <div className="mt-10">
            <Accordion items={contact.faq} />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  )
}

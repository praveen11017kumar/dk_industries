import { Accordion } from '../components/Accordion'
import { ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { CtaBand } from '../components/CtaBand'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { TierCard } from '../components/TierCard'
import { membershipFaq, membershipSteps, tiers } from '../content'
import { useTitle } from '../lib/useTitle'

export function Membership() {
  useTitle('Membership')
  return (
    <>
      <PageHero eyebrow="Membership" title={{ sans: 'Belong to', serif: 'the bay' }} lead="Race, cruise, learn or simply have lunch on the terrace. Membership is by application, and open to sailors of every level.">
        <ButtonLink to="/membership/apply" variant="solid" size="lg">
          Start an application
        </ButtonLink>
        <ButtonLink to="/events/new-members-evening" variant="outline" size="lg">
          Come to a new members’ evening
        </ButtonLink>
      </PageHero>

      <section className="py-24 lg:py-32" aria-labelledby="tiers-title">
        <Container>
          <SectionHeading id="tiers-title" eyebrow="Annual fees" title={{ sans: 'Three ways', serif: 'to join' }} body="Fees are for the calendar year and can be paid quarterly. The entrance fee is paid once, on election." />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {tiers.map((t, i) => (
              <Reveal key={t.id} delay={i * 0.08} className="flex">
                <TierCard tier={t} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-shell py-24 lg:py-32" aria-labelledby="steps-title">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading id="steps-title" eyebrow="How it works" title={{ sans: 'From application', serif: 'to burgee' }} />
            <ol className="mt-12 flex flex-col gap-8">
              {membershipSteps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[48px_1fr] gap-5">
                  <span className="round grid size-12 place-items-center rounded-full border border-line-strong font-serif text-[22px] text-sea italic">{i + 1}</span>
                  <div>
                    <h3 className="text-[19px] font-medium tracking-[-0.02em] text-ink">{s.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <Photo name="crew" alt="A crew in navy jackets trimming sheets on a racing yacht" className="aspect-[4/5] rounded-[22px] lg:aspect-auto" />
        </Container>
      </section>

      <section className="py-24 lg:py-32" aria-labelledby="faq-title">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionHeading id="faq-title" eyebrow="Questions" title={{ sans: 'Before you', serif: 'apply' }} body="Anything else, the membership secretary is happy to talk it through." />
          <Accordion items={membershipFaq} />
        </Container>
      </section>

      <CtaBand />
    </>
  )
}

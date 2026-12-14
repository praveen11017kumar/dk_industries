import { Accordion } from '../components/Accordion'
import { ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { CtaBand } from '../components/CtaBand'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { TierCard } from '../components/TierCard'
import { membershipFaq, tiers } from '../content'
import { useTitle } from '../lib/useTitle'

export function Membership() {
  useTitle('Membership')
  return (
    <>
      <PageHero eyebrow="Membership" title={{ sans: 'Belong to', serif: 'the bay' }} lead="Race, cruise, learn or simply have lunch on the terrace. Membership is open to sailors of every level.">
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

      <section className="py-24 lg:py-32" aria-labelledby="faq-title">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionHeading id="faq-title" eyebrow="Questions" title={{ sans: 'Membership', serif: 'questions' }} body="Anything else, the membership secretary is happy to talk it through." />
          <Accordion items={membershipFaq} />
        </Container>
      </section>

      <CtaBand />
    </>
  )
}

import { Accordion } from '../components/Accordion'
import { Container } from '../components/Container'
import { PageHero } from '../components/PageHero'
import { contact } from '../content'
import { useTitle } from '../lib/useTitle'

export function FAQs() {
  useTitle('FAQs')

  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title={{ sans: 'Frequently asked', serif: 'questions' }}
        lead="The questions the harbour office is asked most. Choose one to read the answer; if yours is not here, send us a message."
      />
      <section className="border-b border-line bg-shell py-16 lg:py-24">
        <Container>
          <Accordion items={contact.faq} />
        </Container>
      </section>
    </>
  )
}

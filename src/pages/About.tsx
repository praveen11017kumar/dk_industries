import { Accordion } from '../components/Accordion'
import { Container } from '../components/Container'
import { CtaBand } from '../components/CtaBand'
import { Eyebrow } from '../components/Eyebrow'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { about, contact } from '../content'
import { useTitle } from '../lib/useTitle'

export function About() {
  useTitle('About Kalyani Industries')
  return (
    <>
      <PageHero eyebrow="About us" title={about.title} lead={about.lead} />

      <section className="py-24 lg:py-32" aria-labelledby="story-title">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <Photo name="quarry" alt="Limestone quarry operations supplying material for lime products" className="aspect-[5/4] rounded-[22px]" eager />
          </Reveal>
          <div>
            <Eyebrow>Our journey</Eyebrow>
            <h2 id="story-title" className="mt-5 text-title font-medium tracking-[-0.035em] text-ink">
              Building a legacy <span className="font-serif font-normal text-sea italic">in lime</span>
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

      <section className="border-y border-line bg-shell py-24 lg:py-32" aria-labelledby="operations-title">
        <Container>
          <SectionHeading
            id="operations-title"
            eyebrow="Our operations"
            title={{ sans: 'From limestone', serif: 'to lime products' }}
            body="Our work spans raw material preparation, lime manufacturing, product checks, packing, and dispatch from Piduguralla, Andhra Pradesh."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <Photo name="lime_production_process" alt="Lime production stages from limestone preparation through manufacturing, quality checks, packaging, and dispatch" className="aspect-[810/478] rounded-[22px]" />
            <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {about.operations.map((operation) => (
                <div key={operation.title} className="border-t border-line-strong pt-5">
                  <h3 className="text-[19px] font-medium tracking-[-0.02em] text-ink">{operation.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{operation.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24 lg:py-32" aria-labelledby="leadership-title">
        <Container>
          <SectionHeading
            id="leadership-title"
            eyebrow="Our leadership"
            title={{ sans: 'A family-led', serif: 'lime business' }}
            body="Founded by Devarapalli Koteswara Rao, Kalyani Industries is led by his son, proprietor Devarapalli Jaya Prakash. Based in Piduguralla, Guntur District, Andhra Pradesh, the company manufactures quality burnt lime and hydrated lime."
          />
          <ul className="mt-14 grid max-w-4xl gap-px overflow-hidden rounded-[22px] border border-line bg-line sm:grid-cols-2">
            {about.leadership.map((m) => (
              <li key={m.role} className="bg-sand p-8">
                <p className="text-[14px] text-muted">{m.role}</p>
                <p className="mt-2 text-[22px] font-medium tracking-[-0.02em] text-ink">{m.name}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{m.detail}</p>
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
            body="Answers to common questions about lime products, their applications, quality, packaging, and safe handling."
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

import { cta } from '../content'
import { ButtonLink } from './Button'
import { Container } from './Container'
import { Headline } from './Headline'
import { Reveal } from './Reveal'
import { Seascape } from './Seascape'

export function CtaBand() {
  return (
    <section className="on-sea relative isolate overflow-hidden text-foam" aria-labelledby="cta-title">
      <Seascape vignette={false} />
      <Container className="relative flex flex-col items-center py-28 text-center lg:py-36">
        <Reveal>
          <Headline id="cta-title" phrase={cta.title} tone="sea" className="text-[clamp(2.6rem,1.4rem+4vw,5rem)] leading-[1.02]" />
          <p className="mx-auto mt-6 max-w-md text-[18px] leading-relaxed text-mist">{cta.body}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink to={cta.primary.to} variant="solid" size="lg">
              {cta.primary.label}
            </ButtonLink>
            <ButtonLink to={cta.secondary.to} variant="outline" size="lg">
              {cta.secondary.label}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

import { Container } from '../components/Container'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { applications } from '../content'
import { useTitle } from '../lib/useTitle'

export function Application() {
  useTitle('Application')

  return (
    <>
      <PageHero
        eyebrow="Application"
        title={{ sans: 'Lime in', serif: 'industry' }}
        lead="Discover how lime supports a wide range of industries, from manufacturing and construction to agriculture and water treatment."
      />
      <section className="bg-shell py-16 lg:py-24" aria-labelledby="applications-heading">
        <Container wide>
          <div className="text-center">
            <h2 id="applications-heading" className="text-[clamp(1.8rem,1.3rem+2vw,2.5rem)] font-medium tracking-[-0.035em] text-ink">
              Lime's multifaceted magic across industries
            </h2>
            <p className="mt-3 text-[18px] font-medium text-ink">Application of Lime</p>
          </div>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {applications.map((industry) => (
              <article key={industry.title}>
                <Photo name={industry.image} alt={industry.imageAlt} className="aspect-[3/2] rounded-[12px]" />
                <h2 className="mt-5 text-center text-[21px] font-medium tracking-[-0.025em] text-ink">
                  {industry.title}
                </h2>
                <p className="mx-auto mt-3 max-w-[390px] text-center text-[14px] leading-relaxed text-muted">
                  {industry.body}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}

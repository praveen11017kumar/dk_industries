import { useParams } from 'react-router'

import { Container } from '../components/Container'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { footer } from '../content'
import { useTitle } from '../lib/useTitle'
import { NotFound } from './NotFound'

export function BusinessDetail() {
  const { slug } = useParams()
  const area = footer.business.find((item) => item.slug === slug)
  const paragraphs = area && (typeof area.body === 'string' ? [area.body] : area.body)
  useTitle(area?.title ?? 'Page not found')
  if (!area) return <NotFound />

  return (
    <>
      <PageHero
        eyebrow="Our Business"
        title={{ sans: area.title }}
        crumbs={[{ label: 'Home', to: '/' }]}
      />
      <article className="py-16 lg:py-24">
        <Container aria-labelledby="business-detail-title">
          <h2 id="business-detail-title" className="mb-6 text-[28px] font-medium tracking-[-0.03em] text-ink">
            {area.subtitle}
          </h2>
          <Photo name={area.image} alt={area.imageAlt} className="aspect-[21/9] rounded-[22px]" eager />
          <div className="mx-auto mt-10 max-w-[960px] space-y-4 text-center">
            {paragraphs?.map((paragraph) => (
              <p key={paragraph} className="text-[19px] leading-[1.7] text-ink-2">
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </article>
    </>
  )
}

import { ArrowLeft } from 'lucide-react'
import { useParams } from 'react-router'

import { ArticleCard } from '../components/ArticleCard'
import { ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { ProductSpecifications } from '../components/ProductSpecifications'
import { articles, productSpecifications } from '../content'
import { useTitle } from '../lib/useTitle'
import { NotFound } from './NotFound'

export function Article() {
  const { slug } = useParams()
  const article = articles.find((a) => a.slug === slug)
  useTitle(article?.title ?? 'Page not found')
  if (!article || !article.slug) return <NotFound />
  const specifications = productSpecifications[article.slug]
  const hasWideSpecifications = (specifications?.columns.length ?? 0) > 2
  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3)
  return (
    <>
      <PageHero
        eyebrow={`${article.category}`}
        title={{ sans: article.title }}
        lead={article.excerpt}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Products', to: '/products' },
        ]}
      />
      <article className="py-16 lg:py-24">
        <Container>
          <Photo name={article.image} alt="" className="aspect-[21/9] rounded-[22px]" eager />
          <div className="mx-auto mt-14 max-w-[680px]">
            <div className="mt-6 space-y-6 text-[19px] leading-[1.7] text-ink-2 first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[72px] first-letter:leading-[0.8] first-letter:text-sea">
              {article.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          {specifications && <ProductSpecifications title={article.title} specifications={specifications} />}
          <div className={`mx-auto mt-12 ${hasWideSpecifications ? 'w-full' : 'max-w-[680px]'}`}>
            <ButtonLink to="/products" variant="line" icon={<ArrowLeft aria-hidden className="size-4" />}>
              All products
            </ButtonLink>
          </div>
        </Container>
      </article>
      <section className="border-t border-line bg-shell py-20" aria-labelledby="related-title">
        <Container>
          <h2 id="related-title" className="text-[28px] font-medium tracking-[-0.03em] text-ink">
            Keep <span className="font-serif font-normal text-sea italic">reading</span>
          </h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}

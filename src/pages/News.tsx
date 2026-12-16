import { useState } from 'react'

import { ArticleCard } from '../components/ArticleCard'
import { Container } from '../components/Container'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { Segmented } from '../components/Segmented'
import { additionalProducts, articles } from '../content'
import { useTitle } from '../lib/useTitle'

const filters = ['All', 'Lime Stone', 'Quick Lime', 'Hydrated Lime', 'Precipitated calcium Carbonate(PCC)', 'Other Products'] as const

export function News() {
  useTitle('Products')
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const list = articles.filter((a) => filter === 'All' || a.category === filter)
  const showAdditionalProducts = filter === 'All' || filter === 'Other Products'
  return (
    <>
      <PageHero eyebrow="Products" title={{ sans: 'Our Products of ', serif: 'Lime' }} lead="A versatile range of high-purity limestone derivatives—including limestone powder, quicklime, hydrated lime, and PCC—designed for industrial, construction, and environmental use." />
      <section className="py-20 lg:py-28" aria-label="Articles">
        <Container>
          <Segmented label="Filter products" options={filters} value={filter} onChange={setFilter} />
          {filter !== 'Other Products' && (
            <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {list.map((a, i) => (
                <Reveal key={a.slug} delay={(i % 3) * 0.06} className={i === 0 && filter === 'All' ? 'md:col-span-2' : undefined}>
                  <ArticleCard article={a} large={i === 0 && filter === 'All'} />
                </Reveal>
              ))}
            </div>
          )}
          {showAdditionalProducts && (
            <section className="mt-16" aria-labelledby="additional-products-title">
              <h2 id="additional-products-title" className="text-[26px] font-medium tracking-[-0.03em] text-ink">
                More products
              </h2>
              <div className="mt-8 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
                {additionalProducts.map((product) => (
                  <article key={product.title}>
                    <Photo name={product.image} alt="" className="aspect-[4/3] rounded-[18px]" />
                    <h3 className="mt-4 text-[21px] font-medium tracking-[-0.025em] text-ink">{product.title}</h3>
                  </article>
                ))}
              </div>
            </section>
          )}
        </Container>
      </section>
    </>
  )
}

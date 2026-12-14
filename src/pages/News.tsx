import { useState } from 'react'

import { ArticleCard } from '../components/ArticleCard'
import { Container } from '../components/Container'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { Segmented } from '../components/Segmented'
import { articles } from '../content'
import { useTitle } from '../lib/useTitle'

const filters = ['All', 'Lime Stone', 'Quick Lime', 'Hydrated Lime', 'Precipitated calcium Carbonate(PCC)'] as const

export function News() {
  useTitle('Products')
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const list = articles.filter((a) => filter === 'All' || a.category === filter)
  return (
    <>
      <PageHero eyebrow="Products" title={{ sans: 'Our Products of ', serif: 'Lime' }} lead="A versatile range of high-purity limestone derivatives—including limestone powder, quicklime, hydrated lime, and PCC—designed for industrial, construction, and environmental use." />
      <section className="py-20 lg:py-28" aria-label="Articles">
        <Container>
          <Segmented label="Filter products" options={filters} value={filter} onChange={setFilter} />
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {list.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 0.06} className={i === 0 && filter === 'All' ? 'md:col-span-2' : undefined}>
                <ArticleCard article={a} large={i === 0 && filter === 'All'} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}

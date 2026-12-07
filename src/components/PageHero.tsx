import type { ReactNode } from 'react'
import { Link } from 'react-router'

import { Container } from './Container'
import { Eyebrow } from './Eyebrow'
import { Headline, type Phrase } from './Headline'
import { Seascape } from './Seascape'

export function PageHero({ eyebrow, title, lead, children, crumbs, aside }: { eyebrow?: string; title: Phrase; lead?: string; children?: ReactNode; crumbs?: { label: string; to: string }[]; aside?: ReactNode }) {
  return (
    <section className="on-sea relative isolate overflow-hidden text-foam">
      <Seascape />
      <Container className="relative pt-[150px] pb-16 lg:pt-[190px] lg:pb-24">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-[14px] text-mist">
              {crumbs.map((c) => (
                <li key={c.to} className="flex items-center gap-2">
                  <Link to={c.to} className="inline-flex min-h-10 min-w-10 items-center rounded-[4px] hov:text-foam hov:underline underline-offset-4">
                    {c.label}
                  </Link>
                  <span aria-hidden>/</span>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl animate-fade-up">
            {eyebrow && <Eyebrow tone="sea">{eyebrow}</Eyebrow>}
            <Headline as="h1" phrase={title} tone="sea" className="mt-5 text-[clamp(2.6rem,1.4rem+3.6vw,4.6rem)] leading-[1.02]" />
            {lead && <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-mist">{lead}</p>}
            {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
          </div>
          {aside}
        </div>
      </Container>
    </section>
  )
}

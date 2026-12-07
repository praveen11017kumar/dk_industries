import { Link } from 'react-router'

import { footer, site } from '../content'
import { Container } from './Container'
import { Monogram } from './Logo'
import { NewsletterForm } from './NewsletterForm'

export function Footer() {
  return (
    <footer className="on-sea bg-abyss text-mist">
      <Container className="grid gap-14 pt-20 pb-10 xl:grid-cols-[1.2fr_2fr]">
        <div className="max-w-sm">
          <Link to="/" className="inline-flex rounded-md text-foam">
            <Monogram className="text-[60px]" />
            <span className="sr-only">{site.name}, home</span>
          </Link>
          <p className="mt-4 text-[22px] font-medium tracking-[-0.02em] text-foam">{site.name}</p>
          <p className="mt-3 text-[15px] leading-relaxed">{footer.blurb}</p>
          <div className="mt-10">
            <h2 className="text-[15px] font-medium text-foam">{footer.newsletter.title}</h2>
            <p className="mt-1 mb-4 text-[14px]">{footer.newsletter.body}</p>
            <NewsletterForm />
          </div>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          {footer.columns.map((col) => (
            <div key={col.title}>
              <h2 className="text-[14px] font-medium text-haze">{col.title}</h2>
              <ul className="mt-4 flex flex-col gap-1">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="inline-flex min-h-10 min-w-10 items-center rounded-[4px] text-[15px] text-foam/90 hov:text-foam hov:underline underline-offset-4">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="text-[14px] font-medium text-haze">Harbour office</h2>
            <address className="mt-4 text-[15px] leading-relaxed not-italic text-foam/90">
              {site.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              <a href={site.phoneHref} className="mt-3 inline-flex min-h-10 items-center rounded-[4px] hov:underline underline-offset-4">
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="inline-flex min-h-10 items-center rounded-[4px] hov:underline underline-offset-4">
                {site.email}
              </a>
              <span className="block text-haze">{site.vhf}</span>
            </address>
          </div>
        </div>
      </Container>
      <Container className="flex flex-col gap-3 border-t border-white/10 py-7 text-[13px] text-haze sm:flex-row sm:justify-between">
        <p>{footer.legal}</p>
        <p>Founded {site.founded} on the {site.place}</p>
      </Container>
    </footer>
  )
}

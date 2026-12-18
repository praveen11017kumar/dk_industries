import { Link } from 'react-router'

import { footer } from '../content'
import { Container } from './Container'

export function Footer() {
  return (
    <footer className="on-sea bg-abyss text-mist">
      <Container className="grid gap-14 pt-14 pb-10 xl:grid-cols-[1fr_3fr]">
        <div className="max-w-sm">
          <Link to="/" className="inline-flex max-w-full items-center rounded-md" aria-label={`${footer.name}, home`}>
            <img src="/images/ki_logo.webp" alt="" className="h-16 w-auto max-w-full object-contain brightness-0 invert" />
          </Link>
          <p className="mt-4 text-[22px] font-medium tracking-[-0.02em] text-foam">{footer.name}</p>
          <p className="mt-1 text-[15px] font-medium text-haze">{footer.foundedIn}</p>
          <p className="mt-1 text-[18px] font-medium text-haze">{footer.founder}</p>
          <p className="text-[15px] leading-relaxed">{footer.primary_mobile}</p>
          <p className="mt-1 text-[18px] font-medium text-haze">{footer.proprietor}</p>
          <p className="text-[15px] leading-relaxed">{footer.alternate_mobile}</p>
          <p className="mt-3 text-[15px] leading-relaxed">{footer.blurb}</p>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-[14px] font-medium text-haze">Our Business</h2>
            <ul className="mt-4 flex flex-col gap-1">
              {footer.business.map((area) => (
                <li key={area.slug}>
                  <Link to={`/business/${area.slug}`} className="inline-flex min-h-8 items-center rounded-[4px] text-[15px] text-foam/90 hov:text-foam hov:underline underline-offset-4">
                    {area.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {footer.columns.map((col) => (
            <div key={col.title}>
              <h2 className="text-[14px] font-medium text-haze">{col.title}</h2>
              <ul className="mt-4 flex flex-col gap-1">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="inline-flex min-h-8 items-center rounded-[4px] text-[15px] text-foam/90 hov:text-foam hov:underline underline-offset-4">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="text-[14px] font-medium text-haze">Connect with us!</h2>
            <address className="mt-4 text-[15px] leading-relaxed not-italic text-foam/90">
              <span className="block">Call / WhatsApp us at</span>
              <a href={footer.phoneHref} className="block min-h-8 rounded-[4px] hov:underline underline-offset-4">
                +91 {footer.phone}
              </a>
              <span className="mt-2 block">Mail us at</span>
              <a href={`mailto:${footer.email}`} className="block min-h-8 rounded-[4px] hov:underline underline-offset-4">
                {footer.email}
              </a>
              <span className="mt-2 block">Head office address</span>
              {footer.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              <span className="block">{footer.proprietor}</span>
              <span className="block text-haze">{footer.name}</span>
            </address>
          </div>
        </div>
      </Container>
      <Container className="flex flex-col gap-3 border-t border-white/10 py-7 text-[13px] text-haze sm:flex-row sm:justify-between">
        <p>{footer.legal}</p>
        <p>{footer.proprietor}</p>
      </Container>
    </footer>
  )
}

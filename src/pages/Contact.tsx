import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'

import { Alert } from '../components/Alert'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Input, Select, Textarea } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { useToast } from '../components/Toast'
import { contact, footer, productOptions } from '../content'
import { useForm } from '../lib/useForm'
import { useTitle } from '../lib/useTitle'
import { validateContact } from '../shared/validation'

export function Contact() {
  useTitle('Contact')
  const toast = useToast()
  const form = useForm({ name: '', email: '', topic: '', message: '' }, validateContact, '/api/contact')
  const [reference, setReference] = useState('')

  return (
    <>
      <PageHero eyebrow="Contact" title={contact.title} lead={contact.lead} />

      <Container className="py-16 lg:py-24">
        <section aria-labelledby="contact-details-title">
          <div className="max-w-4xl">
            <h2 id="contact-details-title" className="text-[32px] font-medium tracking-[-0.03em] text-ink sm:text-[38px]">
              Drop us a line
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-muted">
              Connect with us about product enquiries, orders, delivery schedules, or samples. Our team is ready to help by phone, email, or message.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <article className="rounded-[18px] border border-line bg-shell p-6 shadow-card">
              <span className="round grid size-14 place-items-center rounded-full bg-navy text-foam">
                <MapPin aria-hidden strokeWidth={1.6} className="size-6" />
              </span>
              <h3 className="mt-6 text-[19px] font-medium tracking-[-0.02em] text-ink">Our location</h3>
              <address className="mt-2 text-[15px] leading-relaxed not-italic text-muted">
                {footer.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </article>

            <article className="rounded-[18px] border border-line bg-shell p-6 shadow-card">
              <span className="round grid size-14 place-items-center rounded-full bg-navy text-foam">
                <Phone aria-hidden strokeWidth={1.6} className="size-6" />
              </span>
              <h3 className="mt-6 text-[19px] font-medium tracking-[-0.02em] text-ink">Call us</h3>
              <a href={footer.phoneHref} className="mt-2 inline-flex min-h-8 rounded-[4px] text-[15px] text-sea hov:underline underline-offset-4">
                +91 {footer.phone}
              </a>
            </article>

            <article className="rounded-[18px] border border-line bg-shell p-6 shadow-card">
              <span className="round grid size-14 place-items-center rounded-full bg-navy text-foam">
                <Mail aria-hidden strokeWidth={1.6} className="size-6" />
              </span>
              <h3 className="mt-6 text-[19px] font-medium tracking-[-0.02em] text-ink">Mail us</h3>
              <a href={`mailto:${footer.email}`} className="mt-2 inline-flex min-h-8 break-all rounded-[4px] text-[15px] text-sea hov:underline underline-offset-4">
                {footer.email}
              </a>
            </article>
          </div>

          <div className="mt-8 grid overflow-hidden rounded-[22px] border border-line bg-shell shadow-card lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div className="flex flex-col items-start justify-center p-6 sm:p-8 lg:p-10">
              <span className="round grid size-12 place-items-center rounded-full bg-navy text-foam">
                <MapPin aria-hidden strokeWidth={1.6} className="size-5" />
              </span>
              <p className="mt-5 text-[13px] font-semibold uppercase tracking-[0.12em] text-sea">Visit us</p>
              <h3 className="mt-2 text-[26px] font-medium tracking-[-0.03em] text-ink">Find us in Piduguralla</h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">
                View our location in Andhra Pradesh and get directions to Kalyani Industries.
              </p>
              <a
                href={contact.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-[8px] bg-navy px-5 text-[14px] font-medium text-foam shadow-button transition-colors hov:bg-sea"
              >
                Open in Google Maps
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </div>
            <div className="relative min-h-[280px] bg-sand-2 sm:min-h-[360px] lg:min-h-[400px]">
              <iframe
                title="Kalyani Industries location on Google Maps"
                src={`${contact.mapUrl}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 size-full border-0"
              />
            </div>
          </div>
        </section>

        <div className="mx-auto mt-14 max-w-4xl rounded-[22px] border border-line bg-shell p-6 shadow-card sm:p-8">
          {reference ? (
            <div aria-live="polite">
              <Alert tone="success" title="Message sent">
                Reference {reference}. We’ll reply to {form.values.email}.
              </Alert>
              <Button variant="line" className="mt-6" onClick={() => {
                form.reset()
                setReference('')
              }}>
                Send another message
              </Button>
            </div>
          ) : (
            <form
              ref={form.ref}
              noValidate
              onSubmit={(e) =>
                form.submit(e, (data) => {
                  setReference(data.reference)
                  toast('Message sent')
                })
              }
              className="grid h-fit content-start gap-4 sm:grid-cols-2"
            >
              <h2 className="text-[24px] font-medium tracking-[-0.025em] text-ink sm:col-span-2">Send a message</h2>
              {form.formError && <Alert tone="error" title={form.formError} className="sm:col-span-2" />}
              <Input label="Name" autoComplete="name" {...form.bind('name')} />
              <Input label="Email" type="email" autoComplete="email" {...form.bind('email')} />
              <Select label="Products" options={productOptions} placeholder="Choose a product" wrapClassName="sm:col-span-2" {...form.bind('topic')} />
              <Textarea label="Message" rows={3} wrapClassName="sm:col-span-2" {...form.bind('message')} />
              <p className="text-[14px] leading-relaxed text-muted sm:col-span-2">
                Your message will be sent directly to {contact.recipient}.
              </p>
              <div className="sm:col-span-2">
                <Button type="submit" variant="ink" size="lg" loading={form.status === 'submitting'}>
                  Send message
                </Button>
              </div>
            </form>
          )}
        </div>
      </Container>
    </>
  )
}

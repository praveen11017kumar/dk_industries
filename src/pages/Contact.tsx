import { Mail, Phone } from 'lucide-react'
import { useState } from 'react'

import { Accordion } from '../components/Accordion'
import { Alert } from '../components/Alert'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Input, Select, Textarea } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { SectionHeading } from '../components/SectionHeading'
import { useToast } from '../components/Toast'
import { contact, site } from '../content'
import { useForm } from '../lib/useForm'
import { useTitle } from '../lib/useTitle'
import { validateContact } from '../shared/validation'

export function Contact() {
  useTitle('Contact')
  const toast = useToast()
  const form = useForm({ name: '', email: '', topic: '', message: '' }, validateContact, '/api/contact')
  const [ref, setRef] = useState('')
  return (
    <>
      <PageHero eyebrow="Contact" title={contact.title} lead={contact.lead} />

      <section aria-labelledby="contact-faq-title" className="border-b border-line bg-shell py-16 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <SectionHeading
            id="contact-faq-title"
            eyebrow="Before you write"
            title={{ sans: 'Frequently asked', serif: 'questions' }}
            body="The questions the harbour office is asked most. Choose one to read the answer; if yours is not here, send us a message."
          />
          <Accordion items={contact.faq} />
        </Container>
      </section>

      <Container className="grid gap-14 py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:py-24">
        <div className="flex flex-col gap-10">
          <div>
            <h2 className="text-[20px] font-medium tracking-[-0.02em] text-ink">Harbour office</h2>
            <address className="mt-4 text-[16px] leading-relaxed not-italic text-ink-2">
              {site.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <div className="mt-5 flex flex-col gap-1">
              <a href={site.phoneHref} className="inline-flex min-h-10 items-center gap-3 rounded-[6px] text-[16px] text-sea hov:underline underline-offset-4">
                <Phone aria-hidden strokeWidth={1.5} className="size-5" />
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="inline-flex min-h-10 items-center gap-3 rounded-[6px] text-[16px] text-sea hov:underline underline-offset-4">
                <Mail aria-hidden strokeWidth={1.5} className="size-5" />
                {site.email}
              </a>
            </div>
          </div>
          <dl className="divide-y divide-line border-y border-line">
            {site.hours.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-4 text-[15px]">
                <dt className="text-muted">{k}</dt>
                <dd className="text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <ul className="grid gap-4">
            {contact.desks.map((d) => (
              <li key={d.title} className="rounded-[16px] border border-line bg-shell px-5 py-4">
                <p className="text-[14px] text-muted">{d.title}</p>
                <a href={`mailto:${d.email}`} className="mt-1 inline-flex min-h-10 items-center rounded-[4px] text-[16px] text-ink hov:text-sea hov:underline underline-offset-4">
                  {d.email}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[22px] border border-line bg-shell p-7 sm:p-10">
          {ref ? (
            <div aria-live="polite">
              <Alert tone="success" title="Message sent">
                Reference {ref}. We’ll reply to {form.values.email} within one working day.
              </Alert>
              <Button
                variant="line"
                className="mt-6"
                onClick={() => {
                  form.reset()
                  setRef('')
                }}
              >
                Write another message
              </Button>
            </div>
          ) : (
            <form
              ref={form.ref}
              noValidate
              onSubmit={(e) =>
                form.submit(e, (data) => {
                  setRef(data.reference)
                  toast('Message sent to the harbour office')
                })
              }
              className="grid h-fit content-start gap-6 sm:grid-cols-2"
            >
              <h2 className="text-[24px] font-medium tracking-[-0.025em] text-ink sm:col-span-2">Send a message</h2>
              {form.formError && <Alert tone="error" title={form.formError} className="sm:col-span-2" />}
              <Input label="Name" autoComplete="name" {...form.bind('name')} />
              <Input label="Email" type="email" autoComplete="email" {...form.bind('email')} />
              <Select label="Topic" options={contact.topics} placeholder="Choose a topic" wrapClassName="sm:col-span-2" {...form.bind('topic')} />
              <Textarea label="Message" wrapClassName="sm:col-span-2" {...form.bind('message')} />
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

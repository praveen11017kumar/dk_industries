import { Mail, Phone } from 'lucide-react'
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

      <Container className="grid gap-14 py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:py-24">
        <div className="flex flex-col gap-10 lg:self-center">
          <div>
            <h2 className="text-[20px] font-medium tracking-[-0.02em] text-ink">{footer.name}</h2>
            <p className="mt-2 text-[16px] font-medium text-ink-2">{footer.proprietor}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{footer.blurb}</p>
            <address className="mt-4 text-[16px] leading-relaxed not-italic text-ink-2">
              {footer.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <div className="mt-5 flex flex-col gap-1">
              <a href={footer.phoneHref} className="inline-flex min-h-10 items-center gap-3 rounded-[6px] text-[16px] text-sea hov:underline underline-offset-4">
                <Phone aria-hidden strokeWidth={1.5} className="size-5" />
                +91 {footer.phone}
              </a>
              <a href={`mailto:${footer.email}`} className="inline-flex min-h-10 items-center gap-3 rounded-[6px] text-[16px] text-sea hov:underline underline-offset-4">
                <Mail aria-hidden strokeWidth={1.5} className="size-5" />
                {footer.email}
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-[22px] border border-line bg-shell p-6 sm:p-8">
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

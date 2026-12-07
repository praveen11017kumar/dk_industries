import { Check, Radio } from 'lucide-react'
import { useState } from 'react'

import { Alert } from '../components/Alert'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Input, Select } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { SectionHeading } from '../components/SectionHeading'
import { useToast } from '../components/Toast'
import { marina, site } from '../content'
import { money } from '../lib/format'
import { now, update } from '../lib/store'
import { useForm } from '../lib/useForm'
import { useTitle } from '../lib/useTitle'
import { validateBerth } from '../shared/validation'

function rateFor(loa: number) {
  const bands = [12, 18, 24, 40, 60]
  const i = bands.findIndex((b) => loa <= b)
  return marina.rates[i === -1 ? marina.rates.length - 1 : i]
}

export function Marina() {
  useTitle('Marina and berths')
  const toast = useToast()
  const form = useForm({ name: '', email: '', yachtName: '', loa: '', beam: '', arrival: '', nights: '3', type: marina.berthTypes[0] as string }, validateBerth, '/api/berths')
  const [ref, setRef] = useState('')
  const loa = Number(form.values.loa)
  const nights = Number(form.values.nights)
  const rate = loa >= 4 && loa <= 60 ? rateFor(loa) : null
  const estimate = rate && nights > 0 ? (form.values.type === 'Visitor (nightly)' ? rate.night * nights : rate.month * Math.max(1, Math.ceil(nights / 30))) : null

  return (
    <>
      <PageHero eyebrow="Marina" title={marina.title} lead={marina.lead} />

      <section className="py-24 lg:py-32" aria-labelledby="rates-title">
        <Container className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="min-w-0">
            <SectionHeading id="rates-title" eyebrow="2027 tariff" title={{ sans: 'Berthing', serif: 'rates' }} body="Prices per berth, including water, shore power to 63 A and the harbour launch. Members pay 20% less." />
            <div className="mt-10 overflow-x-auto rounded-[18px] border border-line bg-shell" tabIndex={0} role="region" aria-label="Berthing rates table">
              <table className="w-full min-w-[420px] text-left text-[15px]">
                <caption className="sr-only">Berthing rates by length overall</caption>
                <thead className="bg-sand text-[13px] text-muted">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 font-medium">
                      Length overall
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-medium">
                      A night
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-medium">
                      A month
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {marina.rates.map((r) => (
                    <tr key={r.size} className={rate?.size === r.size ? 'bg-sea/6' : undefined}>
                      <th scope="row" className="px-5 py-4 font-medium text-ink">
                        {r.size}
                      </th>
                      <td className="px-5 py-4 text-ink-2 tabular-nums">{money(r.night)}</td>
                      <td className="px-5 py-4 text-ink-2 tabular-nums">{money(r.month)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {marina.amenities.map((a) => (
                <li key={a} className="flex gap-3 text-[15px] text-ink-2">
                  <Check aria-hidden strokeWidth={1.75} className="mt-0.5 size-4 shrink-0 text-sea" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-6">
            <Photo name="marina" alt="The marina at golden hour, with yachts moored along the pontoons below the clubhouse" className="aspect-[4/3] rounded-[22px]" eager />
            <div className="on-sea rounded-[22px] bg-navy p-7 text-foam">
              <p className="flex items-center gap-3 text-[15px] font-medium">
                <Radio aria-hidden strokeWidth={1.5} className="size-5 text-brass" />
                Approach, {site.vhf}
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-mist">{marina.approach}</p>
            </div>
          </div>
        </Container>
      </section>

      <section id="request" className="border-t border-line bg-shell py-24 lg:py-32" aria-labelledby="request-title">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <SectionHeading id="request-title" eyebrow="Request a berth" title={{ sans: 'Plan your', serif: 'arrival' }} body="The harbour office replies within one working day. For tonight, please call." />
            <Photo name="berth" alt="A wooden pontoon between moored yachts at sunrise" className="mt-10 hidden aspect-square rounded-[22px] lg:block" />
          </div>
          {ref ? (
            <div aria-live="polite">
              <Alert tone="success" title="Berth request sent">
                Reference {ref}. The harbour office will confirm your berth by email. It’s also in your members portal.
              </Alert>
              <Button
                variant="line"
                className="mt-6"
                onClick={() => {
                  form.reset()
                  setRef('')
                }}
              >
                Request another berth
              </Button>
            </div>
          ) : (
            <form
              ref={form.ref}
              noValidate
              onSubmit={(e) =>
                form.submit(e, (data, v) => {
                  update((s) => ({
                    ...s,
                    berths: [{ reference: data.reference, yachtName: v.yachtName, loa: Number(v.loa), arrival: v.arrival, nights: Number(v.nights), type: v.type, createdAt: now() }, ...s.berths],
                  }))
                  setRef(data.reference)
                  toast('Berth request sent to the harbour office')
                })
              }
              className="grid h-fit content-start gap-6 sm:grid-cols-2"
            >
              {form.formError && <Alert tone="error" title={form.formError} className="sm:col-span-2" />}
              <Input label="Your name" autoComplete="name" {...form.bind('name')} />
              <Input label="Email" type="email" autoComplete="email" {...form.bind('email')} />
              <Input label="Yacht name" {...form.bind('yachtName')} />
              <Select label="Berth type" options={marina.berthTypes} {...form.bind('type')} />
              <Input label="Length overall (m)" inputMode="decimal" placeholder="18" {...form.bind('loa')} />
              <Input label="Beam (m)" inputMode="decimal" placeholder="5.2" {...form.bind('beam')} />
              <Input label="Arrival" type="date" min="2026-11-11" {...form.bind('arrival')} />
              <Input label="Nights" inputMode="numeric" {...form.bind('nights')} />
              <div className="flex flex-col gap-4 border-t border-line pt-6 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[15px] text-muted" aria-live="polite">
                  {estimate ? (
                    <>
                      Estimated <span className="font-medium text-ink">{money(estimate)}</span> for a {rate!.size} berth
                    </>
                  ) : (
                    'Enter a length and stay to see an estimate.'
                  )}
                </p>
                <Button type="submit" variant="ink" size="lg" loading={form.status === 'submitting'}>
                  Send request
                </Button>
              </div>
            </form>
          )}
        </Container>
      </section>
    </>
  )
}

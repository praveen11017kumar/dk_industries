import { ArrowLeft, ArrowRight, CircleCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'

import { Alert } from '../components/Alert'
import { Button, ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { Checkbox, Input, Select, Textarea } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { Stepper } from '../components/Stepper'
import { useToast } from '../components/Toast'
import { experienceLevels, tiers } from '../content'
import { cx } from '../lib/cx'
import { money } from '../lib/format'
import { now, update, useStore } from '../lib/store'
import { useForm } from '../lib/useForm'
import { useTitle } from '../lib/useTitle'
import { validateApplication } from '../shared/validation'

const steps = ['Membership', 'About you', 'Your sailing', 'Review'] as const
const stepFields = [['tier'], ['firstName', 'lastName', 'email', 'phone'], ['experience', 'yachtName', 'yachtLength', 'proposer', 'message'], ['agree']]

const blank = {
  tier: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  experience: '',
  yachtName: '',
  yachtLength: '',
  proposer: '',
  needsIntroduction: false,
  message: '',
  agree: false,
}

export function Apply() {
  useTitle('Apply for membership')
  const [params] = useSearchParams()
  const toast = useToast()
  const draft = useStore((s) => s.draft)
  const queryTier = tiers.find((t) => t.id === params.get('tier'))?.id
  const form = useForm({ ...blank, ...(draft as Partial<typeof blank> | null), ...(queryTier ? { tier: queryTier } : {}) }, validateApplication, '/api/applications')
  const [step, setStep] = useState(0)
  const [done, setDone] = useState<{ reference: string; name: string; tier: string } | null>(null)
  const { values } = form

  // Keep an unfinished application across reloads.
  useEffect(() => {
    if (!done) update((s) => ({ ...s, draft: values }))
  }, [values, done])

  const tier = tiers.find((t) => t.id === values.tier)

  function next() {
    if (form.check(stepFields[step])) setStep((s) => Math.min(s + 1, steps.length - 1))
  }

  if (done)
    return (
      <>
        <PageHero eyebrow="Application received" title={{ sans: 'Thank you,', serif: done.name }} lead={`Your ${done.tier} application is with the membership secretary. Your reference is ${done.reference}.`}>
          <ButtonLink to="/portal" variant="solid" size="lg">
            Go to the members portal
          </ButtonLink>
          <ButtonLink to="/events/new-members-evening" variant="outline" size="lg">
            New members’ evening
          </ButtonLink>
        </PageHero>
        <Container className="py-20">
          <ol className="grid gap-6 md:grid-cols-3">
            {['We confirm your proposer and seconder within a week.', 'The committee invites you for coffee, usually within a month.', 'On election, you’ll receive your member number and burgee.'].map((t, i) => (
              <li key={t} className="rounded-[18px] border border-line bg-shell p-7">
                <span className="font-serif text-[28px] text-sea italic">{i + 1}</span>
                <p className="mt-3 text-[16px] leading-relaxed text-ink-2">{t}</p>
              </li>
            ))}
          </ol>
        </Container>
      </>
    )

  return (
    <>
      <PageHero
        eyebrow="Apply"
        title={{ sans: 'Apply for', serif: 'membership' }}
        lead="About ten minutes. Your answers are saved in this browser as you go."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Membership', to: '/membership' },
        ]}
      />
      <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_360px] lg:gap-16 lg:py-24">
        <form
          ref={form.ref}
          noValidate
          onSubmit={(e) =>
            form.submit(e, (data, v) => {
              const name = `${v.firstName} ${v.lastName}`
              const t = tiers.find((x) => x.id === v.tier)!.name
              update((s) => ({ ...s, draft: null, applications: [{ reference: data.reference, tier: t, name, createdAt: now() }, ...s.applications] }))
              setDone({ reference: data.reference, name: v.firstName, tier: t })
              toast('Application sent to the committee')
              window.scrollTo({ top: 0 })
            })
          }
          className="min-w-0"
        >
          <Stepper steps={steps} current={step} />
          <h2 className="mt-10 text-[28px] font-medium tracking-[-0.03em] text-ink">{steps[step]}</h2>

          {form.formError && <Alert tone="error" title={form.formError} className="mt-6" />}

          <div className="mt-8">
            {step === 0 && (
              <fieldset>
                <legend className="sr-only">Choose a membership</legend>
                <div className="grid gap-4">
                  {tiers.map((t) => (
                    <label
                      key={t.id}
                      className={cx(
                        'flex cursor-pointer items-start gap-4 rounded-[16px] border bg-shell p-5 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-swell',
                        values.tier === t.id ? 'border-navy shadow-[inset_0_0_0_1px_var(--color-navy)]' : 'border-line-strong hov:border-ink-2',
                      )}
                    >
                      <input
                        type="radio"
                        name="tier"
                        value={t.id}
                        checked={values.tier === t.id}
                        onChange={() => form.setField('tier', t.id)}
                        aria-invalid={!!form.errors.tier || undefined}
                        className="round mt-1 size-5 shrink-0 accent-navy"
                      />
                      <span className="flex-1">
                        <span className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-[19px] font-medium tracking-[-0.02em] text-ink">{t.name}</span>
                          <span className="text-[15px] text-ink-2">{money(t.price)} a year</span>
                        </span>
                        <span className="mt-1 block text-[15px] leading-relaxed text-muted">{t.summary}</span>
                      </span>
                    </label>
                  ))}
                </div>
                {form.errors.tier && (
                  <p role="alert" className="mt-3 text-[13px] font-medium text-danger">
                    {form.errors.tier}
                  </p>
                )}
              </fieldset>
            )}

            {step === 1 && (
              <div className="grid gap-6 sm:grid-cols-2">
                <Input label="First name" autoComplete="given-name" {...form.bind('firstName')} />
                <Input label="Last name" autoComplete="family-name" {...form.bind('lastName')} />
                <Input label="Email" type="email" autoComplete="email" {...form.bind('email')} />
                <Input label="Phone" type="tel" autoComplete="tel" placeholder="+33 6 12 34 56 78" {...form.bind('phone')} />
              </div>
            )}

            {step === 2 && (
              <div className="grid gap-6 sm:grid-cols-2">
                <Select label="Sailing experience" options={experienceLevels} placeholder="Choose one" wrapClassName="sm:col-span-2" {...form.bind('experience')} />
                <Input label="Yacht name" optional {...form.bind('yachtName')} />
                <Input label="Length overall (metres)" optional inputMode="decimal" {...form.bind('yachtLength')} />
                <Input label="Proposing member" hint="The member who will support your application." disabled={values.needsIntroduction === true} wrapClassName="sm:col-span-2" {...form.bind('proposer')} />
                <Checkbox label="I don’t know a member yet. Please introduce me." className="sm:col-span-2" {...form.bindCheck('needsIntroduction')} />
                <Textarea label="Anything else the committee should know" optional wrapClassName="sm:col-span-2" {...form.bind('message')} />
              </div>
            )}

            {step === 3 && (
              <div>
                <dl className="divide-y divide-line rounded-[16px] border border-line bg-shell">
                  {[
                    ['Membership', tier ? `${tier.name}, ${money(tier.price)} a year` : '—'],
                    ['Name', `${values.firstName} ${values.lastName}`],
                    ['Email', values.email],
                    ['Phone', values.phone],
                    ['Experience', values.experience],
                    ['Yacht', values.yachtName ? `${values.yachtName}${values.yachtLength ? `, ${values.yachtLength} m` : ''}` : 'None'],
                    ['Proposer', values.needsIntroduction ? 'Introduction requested' : values.proposer],
                  ].map(([k, v]) => (
                    <div key={k} className="grid gap-1 px-5 py-4 sm:grid-cols-[160px_1fr]">
                      <dt className="text-[14px] text-muted">{k}</dt>
                      <dd className="text-[15px] text-ink">{v || '—'}</dd>
                    </div>
                  ))}
                </dl>
                <Checkbox className="mt-6" label="I confirm these details are correct, and agree to the club rules." {...form.bindCheck('agree')} />
              </div>
            )}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
            {step > 0 ? (
              <Button variant="line" icon={<ArrowLeft aria-hidden className="size-4" />} onClick={() => setStep((s) => s - 1)}>
                Back
              </Button>
            ) : (
              <span />
            )}
            {step < steps.length - 1 ? (
              <Button variant="ink" iconRight={<ArrowRight aria-hidden className="size-4" />} onClick={next}>
                Continue
              </Button>
            ) : (
              <Button type="submit" variant="ink" loading={form.status === 'submitting'}>
                Send application
              </Button>
            )}
          </div>
        </form>

        <aside className="h-fit rounded-[20px] border border-line bg-shell p-7 lg:sticky lg:top-28">
          <h2 className="text-[18px] font-medium tracking-[-0.02em] text-ink">Your membership</h2>
          {tier ? (
            <>
              <p className="mt-4 text-[15px] text-muted">{tier.name}</p>
              <p className="mt-1 text-[36px] leading-none font-medium tracking-[-0.04em] text-ink">{money(tier.price)}</p>
              <p className="mt-2 text-[14px] text-muted">a year, plus {money(tier.entrance)} entrance fee on election</p>
              <ul className="mt-6 flex flex-col gap-2.5 border-t border-line pt-6">
                {tier.perks.map((p) => (
                  <li key={p} className="flex gap-2.5 text-[14px] text-ink-2">
                    <CircleCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-sea" />
                    {p}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="mt-3 text-[15px] leading-relaxed text-muted">Choose a membership to see its fees and what’s included.</p>
          )}
          <p className="mt-6 border-t border-line pt-6 text-[14px] leading-relaxed text-muted">Nothing is charged until the committee elects you.</p>
        </aside>
      </Container>
    </>
  )
}

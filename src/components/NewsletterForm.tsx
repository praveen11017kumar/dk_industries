import { useState, type FormEvent } from 'react'

import { postJson } from '../lib/api'
import { update, useStore } from '../lib/store'
import { validateNewsletter } from '../shared/validation'
import { Button } from './Button'

export function NewsletterForm() {
  const subscribed = useStore((s) => s.newsletter)
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    const check = validateNewsletter({ email })
    if (!check.ok) return setError(check.fields.email)
    setBusy(true)
    const res = await postJson('/api/newsletter', { email })
    setBusy(false)
    if (!res.ok) return setError(res.fields.email ?? res.error)
    setError('')
    update((s) => ({ ...s, newsletter: true }))
  }

  if (subscribed)
    return (
      <p role="status" className="rounded-[12px] border border-white/15 bg-white/6 px-4 py-3.5 text-[15px] text-mist">
        You’re on the list. The next club letter arrives at the start of the month.
      </p>
    )

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-2">
      <label htmlFor="nl-email" className="sr-only">
        Email address
      </label>
      <div className="flex gap-2">
        <input
          id="nl-email"
          type="email"
          autoComplete="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!error || undefined}
          aria-describedby={error ? 'nl-err' : undefined}
          className="h-11 min-w-0 flex-1 rounded-[8px] border border-white/25 bg-white/8 px-4 text-[15px] text-foam placeholder:text-haze focus:border-foam focus:outline-none"
        />
        <Button type="submit" variant="solid" loading={busy}>
          Subscribe
        </Button>
      </div>
      {error && (
        <p id="nl-err" role="alert" className="text-[13px] text-danger-light">
          {error}
        </p>
      )}
    </form>
  )
}

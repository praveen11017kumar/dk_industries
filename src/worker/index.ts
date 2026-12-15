import { Hono, type Context } from 'hono'

import {
  validateContact,
  validateNewsletter,
  validateRaceEntry,
  validateRsvp,
  type Result,
} from '../shared/validation'

// The Worker in front of the static site. Each form posts here, is validated
// with the same rules the page uses, and gets a reference back. Nothing is
// stored server-side: wire these handlers to email, a CRM or a D1 table.
type Env = { ASSETS: Fetcher }

const app = new Hono<{ Bindings: Env }>()

function ref(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
}

async function readJson(c: Context): Promise<Record<string, unknown> | null> {
  if (!(c.req.header('content-type') ?? '').includes('application/json')) return null
  const body = await c.req.json().catch(() => null)
  return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
}

function route<T>(path: string, validate: (input: Record<string, unknown>) => Result<T>, prefix: string, extra?: (v: T) => object) {
  app.post(path, async (c) => {
    const body = await readJson(c)
    if (!body) return c.json({ error: 'Send a JSON body.' }, 400)
    const result = validate(body)
    if (!result.ok) return c.json({ error: 'Check the highlighted fields.', fields: result.fields }, 422)
    return c.json({ ok: true, reference: ref(prefix), ...(extra ? extra(result.value) : {}) }, 201)
  })
}

app.get('/api/health', (c) => c.json({ ok: true }))

route('/api/race-entries', validateRaceEntry, 'ENT', (v) => ({ waitlist: v.waitlist }))
route('/api/rsvps', validateRsvp, 'RSV')
route('/api/contact', validateContact, 'MSG')
route('/api/newsletter', validateNewsletter, 'NL')
app.all('/api/*', (c) => c.json({ error: 'Not found' }, 404))
app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app

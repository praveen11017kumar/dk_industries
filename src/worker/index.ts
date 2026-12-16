import { Hono, type Context } from 'hono'

import {
  validateContact,
  validateNewsletter,
  validateRsvp,
  type Result,
} from '../shared/validation'
import { contact } from '../content'
import { sendContactEmail, type SmtpSettings } from './smtp'

// The Worker in front of the static site. JSON form submissions are validated
// with the same rules the page uses and get a reference back. Nothing is
// stored server-side: wire these handlers to a CRM or a D1 table.
type Env = {
  ASSETS: Fetcher
  SMTP_HOST: string
  SMTP_PORT: string
  SMTP_USERNAME: string
  SMTP_PASSWORD: string
  SMTP_FROM_EMAIL: string
}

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

route('/api/rsvps', validateRsvp, 'RSV')
route('/api/newsletter', validateNewsletter, 'NL')
app.post('/api/contact', async (c) => {
  const body = await readJson(c)
  if (!body) return c.json({ error: 'Send a JSON body.' }, 400)

  const result = validateContact(body)
  if (!result.ok) return c.json({ error: 'Check the highlighted fields.', fields: result.fields }, 422)

  const port = Number(c.env.SMTP_PORT)
  if (
    !c.env.SMTP_HOST ||
    !c.env.SMTP_USERNAME ||
    !c.env.SMTP_PASSWORD ||
    !c.env.SMTP_FROM_EMAIL ||
    ![465, 587].includes(port)
  ) {
    return c.json({ error: `Email delivery is not configured. Please email ${contact.recipient} directly.` }, 503)
  }

  const settings: SmtpSettings = {
    host: c.env.SMTP_HOST,
    port: port as 465 | 587,
    username: c.env.SMTP_USERNAME,
    password: c.env.SMTP_PASSWORD,
    from: c.env.SMTP_FROM_EMAIL,
    to: contact.recipient,
  }

  try {
    await sendContactEmail(settings, result.value)
    return c.json({ ok: true, reference: ref('MSG') }, 201)
  } catch (error) {
    console.error('Contact email delivery failed.', error)
    return c.json({ error: `We could not deliver your message. Please email ${contact.recipient} directly.` }, 502)
  }
})
app.all('/api/*', (c) => c.json({ error: 'Not found' }, 404))
app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app

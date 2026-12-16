// Validators shared by the forms (instant feedback) and the Worker (the
// source of truth). Each returns the cleaned value or a map of field errors.
import { events, productOptions } from '../content'

export type FieldErrors = Record<string, string>
export type Result<T> = { ok: true; value: T } | { ok: false; fields: FieldErrors }

type Input = Record<string, unknown>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : typeof v === 'number' && Number.isFinite(v) ? String(v) : '')
const num = (v: unknown) => (typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN)

function need(errors: FieldErrors, key: string, value: string, label: string, max = 120) {
  if (!value) errors[key] = `Enter ${label}.`
  else if (value.length > max) errors[key] = `Keep ${label} under ${max} characters.`
}
function email(errors: FieldErrors, value: string) {
  if (!value) errors.email = 'Enter your email address.'
  else if (!EMAIL.test(value)) errors.email = 'Enter an email address like name@example.com.'
}
function done<T>(errors: FieldErrors, value: T): Result<T> {
  return Object.keys(errors).length ? { ok: false, fields: errors } : { ok: true, value }
}

export function validateRsvp(input: Input) {
  const e: FieldErrors = {}
  const v = { event: str(input.event), name: str(input.name), email: str(input.email), guests: str(input.guests) }
  const ev = events.find((x) => x.slug === v.event)
  if (!ev) e.event = 'This event could not be found.'
  else if (ev.booked >= ev.capacity) e.event = 'This event is full.'
  need(e, 'name', v.name, 'your name', 80)
  email(e, v.email)
  const g = num(v.guests)
  if (!Number.isInteger(g) || g < 1 || g > 6) e.guests = 'Book between 1 and 6 places.'
  return done(e, v)
}

export function validateNewsletter(input: Input) {
  const e: FieldErrors = {}
  const v = { email: str(input.email) }
  email(e, v.email)
  return done(e, v)
}

export function validateContact(input: Input) {
  const e: FieldErrors = {}
  const v = { name: str(input.name), email: str(input.email), topic: str(input.topic), message: str(input.message) }
  need(e, 'name', v.name, 'your name', 80)
  email(e, v.email)
  if (!(productOptions as readonly string[]).includes(v.topic)) e.topic = 'Choose a product.'
  if (v.message.length < 10) e.message = 'Write at least a sentence so we can help.'
  else if (v.message.length > 2000) e.message = 'Keep this under 2,000 characters.'
  return done(e, v)
}

// Validators shared by the forms (instant feedback) and the Worker (the
// source of truth). Each returns the cleaned value or a map of field errors.
import { events, experienceLevels, marina, raceClasses, races, tiers, contact } from '../content'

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

export function validateApplication(input: Input) {
  const e: FieldErrors = {}
  const v = {
    tier: str(input.tier),
    firstName: str(input.firstName),
    lastName: str(input.lastName),
    email: str(input.email),
    phone: str(input.phone),
    experience: str(input.experience),
    yachtName: str(input.yachtName),
    yachtLength: str(input.yachtLength),
    proposer: str(input.proposer),
    needsIntroduction: input.needsIntroduction === true,
    message: str(input.message),
    agree: input.agree === true,
  }
  if (!tiers.some((t) => t.id === v.tier)) e.tier = 'Choose a membership.'
  need(e, 'firstName', v.firstName, 'your first name', 60)
  need(e, 'lastName', v.lastName, 'your last name', 60)
  email(e, v.email)
  if (!/^\+?[\d\s().-]{7,20}$/.test(v.phone)) e.phone = 'Enter a phone number with its country code.'
  if (!(experienceLevels as readonly string[]).includes(v.experience)) e.experience = 'Choose your sailing experience.'
  if (v.yachtLength) {
    const n = num(v.yachtLength)
    if (!Number.isFinite(n) || n < 4 || n > 120) e.yachtLength = 'Enter a length between 4 and 120 metres.'
  }
  if (!v.proposer && !v.needsIntroduction) e.proposer = 'Name a proposing member, or ask us to introduce you.'
  if (v.message.length > 1000) e.message = 'Keep this under 1,000 characters.'
  if (!v.agree) e.agree = 'Confirm the details are correct to apply.'
  return done(e, v)
}

export function validateRaceEntry(input: Input) {
  const e: FieldErrors = {}
  const v = {
    race: str(input.race),
    yachtName: str(input.yachtName),
    sailNumber: str(input.sailNumber).toUpperCase(),
    raceClass: str(input.raceClass),
    loa: str(input.loa),
    skipper: str(input.skipper),
    email: str(input.email),
    crew: str(input.crew),
    agree: input.agree === true,
  }
  const race = races.find((r) => r.slug === v.race)
  if (!race) e.race = 'Choose a race.'
  else if (race.status === 'closed') e.race = 'Entries for this race are not open yet.'
  need(e, 'yachtName', v.yachtName, 'the yacht’s name', 60)
  if (!/^[A-Z]{3} ?\d{1,5}$/.test(v.sailNumber)) e.sailNumber = 'Use a sail number like FRA 1924.'
  if (!(raceClasses as readonly string[]).includes(v.raceClass)) e.raceClass = 'Choose a class.'
  const loa = num(v.loa)
  if (!Number.isFinite(loa) || loa < 6 || loa > 60) e.loa = 'Enter a length between 6 and 60 metres.'
  need(e, 'skipper', v.skipper, 'the skipper’s name', 80)
  email(e, v.email)
  const crew = num(v.crew)
  if (!Number.isInteger(crew) || crew < 2 || crew > 40) e.crew = 'Crew is between 2 and 40, including the skipper.'
  if (!v.agree) e.agree = 'Accept the notice of race to enter.'
  return done(e, { ...v, waitlist: race?.status === 'waitlist' })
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

export function validateBerth(input: Input) {
  const e: FieldErrors = {}
  const v = {
    name: str(input.name),
    email: str(input.email),
    yachtName: str(input.yachtName),
    loa: str(input.loa),
    beam: str(input.beam),
    arrival: str(input.arrival),
    nights: str(input.nights),
    type: str(input.type),
  }
  need(e, 'name', v.name, 'your name', 80)
  email(e, v.email)
  need(e, 'yachtName', v.yachtName, 'the yacht’s name', 60)
  const loa = num(v.loa)
  if (!Number.isFinite(loa) || loa < 4 || loa > 60) e.loa = 'We berth yachts from 4 to 60 metres.'
  const beam = num(v.beam)
  if (!Number.isFinite(beam) || beam < 1 || beam > 14) e.beam = 'Enter a beam between 1 and 14 metres.'
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v.arrival) || Number.isNaN(Date.parse(v.arrival))) e.arrival = 'Choose an arrival date.'
  const nights = num(v.nights)
  if (!Number.isInteger(nights) || nights < 1 || nights > 365) e.nights = 'Stay between 1 and 365 nights.'
  if (!(marina.berthTypes as readonly string[]).includes(v.type)) e.type = 'Choose a berth type.'
  return done(e, v)
}

export function validateContact(input: Input) {
  const e: FieldErrors = {}
  const v = { name: str(input.name), email: str(input.email), topic: str(input.topic), message: str(input.message) }
  need(e, 'name', v.name, 'your name', 80)
  email(e, v.email)
  if (!(contact.topics as readonly string[]).includes(v.topic)) e.topic = 'Choose a topic.'
  if (v.message.length < 10) e.message = 'Write at least a sentence so we can help.'
  else if (v.message.length > 2000) e.message = 'Keep this under 2,000 characters.'
  return done(e, v)
}

export function validateNewsletter(input: Input) {
  const e: FieldErrors = {}
  const v = { email: str(input.email) }
  email(e, v.email)
  return done(e, v)
}

export function validateSignIn(input: Input) {
  const e: FieldErrors = {}
  const v = { email: str(input.email), memberNumber: str(input.memberNumber).toUpperCase() }
  email(e, v.email)
  if (!/^HC-\d{4}$/.test(v.memberNumber)) e.memberNumber = 'Member numbers look like HC-1924.'
  return done(e, v)
}

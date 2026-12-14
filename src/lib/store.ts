import { useSyncExternalStore } from 'react'

// Everything the visitor does is kept in this browser's localStorage under
// one key, so a reload keeps their entries, bookings and portal session.
export type Entry = { reference: string; race: string; yachtName: string; sailNumber: string; raceClass: string; waitlist: boolean; createdAt: string }
export type Rsvp = { reference: string; event: string; guests: number; createdAt: string }
export type BerthRequest = { reference: string; yachtName: string; loa: number; arrival: string; nights: number; type: string; createdAt: string }
export type Member = { email: string; number: string; name: string }

export type State = {
  member: Member | null
  entries: Entry[]
  rsvps: Rsvp[]
  berths: BerthRequest[]
  newsletter: boolean
}

const KEY = 'harbourline:v1'
const empty: State = { member: null, entries: [], rsvps: [], berths: [], newsletter: false }

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty
    const saved = JSON.parse(raw) as Partial<State> & { applications?: unknown; draft?: unknown }
    delete saved.applications
    delete saved.draft
    return { ...empty, ...saved }
  } catch {
    return empty
  }
}

let state = typeof window === 'undefined' ? empty : load()
const listeners = new Set<() => void>()

export function update(fn: (s: State) => State) {
  state = fn(state)
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* storage full or blocked: keep the in-memory copy */
  }
  listeners.forEach((l) => l())
}

export function useStore<T>(select: (s: State) => T): T {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => select(state),
    () => select(empty),
  )
}

export const now = () => new Date().toISOString()

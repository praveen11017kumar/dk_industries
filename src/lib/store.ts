import { useSyncExternalStore } from 'react'

// Newsletter preferences persist in this browser's localStorage.
export type State = {
  newsletter: boolean
}

const KEY = 'harbourline:v1'
const empty: State = { newsletter: false }

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty
    const saved = JSON.parse(raw) as Partial<State> & { rsvps?: unknown; applications?: unknown; draft?: unknown; member?: unknown; berths?: unknown; entries?: unknown }
    delete saved.rsvps
    delete saved.entries
    delete saved.applications
    delete saved.draft
    delete saved.member
    delete saved.berths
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

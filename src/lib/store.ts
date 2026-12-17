import { useSyncExternalStore } from 'react'

// Newsletter preferences persist in this browser's localStorage.
export type State = {
  newsletter: boolean
}

const KEY = 'kalyani-industries:v1'
const LEGACY_KEY = 'harbourline:v1'
const empty: State = { newsletter: false }

function load(): State {
  try {
    const currentRaw = localStorage.getItem(KEY)
    const raw = currentRaw ?? localStorage.getItem(LEGACY_KEY)
    if (!raw) return empty
    const saved = JSON.parse(raw) as Partial<State> & { rsvps?: unknown; applications?: unknown; draft?: unknown; member?: unknown; berths?: unknown; entries?: unknown }
    delete saved.rsvps
    delete saved.entries
    delete saved.applications
    delete saved.draft
    delete saved.member
    delete saved.berths
    const loaded = { ...empty, ...saved }
    if (!currentRaw) {
      try {
        localStorage.setItem(KEY, JSON.stringify(loaded))
      } catch {
        // Keep the loaded preferences usable if the storage key cannot be migrated.
      }
    }
    return loaded
  } catch {
    return empty
  }
}

let state = typeof window === 'undefined' ? empty : load()
const listeners = new Set<() => void>()

export function update(fn: (s: State) => State) {
  state = fn(state)
  const serialized = JSON.stringify(state)
  for (const key of [KEY, LEGACY_KEY]) {
    try {
      localStorage.setItem(key, serialized)
    } catch {
      /* Keep the in-memory copy if storage is full or blocked. */
    }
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

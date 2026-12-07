import type { FieldErrors } from '../shared/validation'

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string; fields: FieldErrors }

// Posts JSON to a Worker route. Field errors come back as a map so forms can
// mark each input; network failures come back as one message.
export async function postJson<T = { ok: true; reference: string }>(path: string, body: unknown): Promise<ApiResult<T>> {
  try {
    const res = await fetch(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
    const json = (await res.json().catch(() => ({}))) as { error?: string; fields?: FieldErrors }
    if (!res.ok) return { ok: false, error: json.error ?? 'Something went wrong. Try again.', fields: json.fields ?? {} }
    return { ok: true, data: json as T }
  } catch {
    return { ok: false, error: 'We couldn’t reach the club. Check your connection and try again.', fields: {} }
  }
}

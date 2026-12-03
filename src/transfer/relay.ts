import { aiRequest } from '../lib/mistral'

/** Address of your transfer relay (a free Cloudflare Worker). Set VITE_RELAY_URL in .env.production. */
export const RELAY_URL = ((import.meta.env.VITE_RELAY_URL as string | undefined) ?? '').trim().replace(/\/+$/, '')
export const relayConfigured = RELAY_URL.startsWith('https://')

export class RelayError extends Error {
  status: number
  constructor(message: string, status = 0) {
    super(message)
    this.status = status
  }
}

async function call(path: string, init: { method?: string; headers?: Record<string, string>; body?: string } = {}) {
  if (!relayConfigured) throw new RelayError('Transfers are not set up in this version of the app.')
  try {
    return await aiRequest(RELAY_URL + path, init)
  } catch {
    throw new RelayError("Couldn't reach the transfer service. Check your internet connection.")
  }
}

/** Store an encrypted blob. Resolves false if the id is already taken. */
export async function upload(id: string, blob: string): Promise<boolean> {
  const r = await call('/v1/drop', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, blob }) })
  if (r.status === 201) return true
  if (r.status === 409) return false
  if (r.status === 413) throw new RelayError('Your data is too big to transfer this way. Use Backup, Export instead.', 413)
  throw new RelayError(`The transfer service answered ${r.status}. Try again in a moment.`, r.status)
}

/** Fetch the blob, or null if there is none (wrong code, expired or already collected). */
export async function download(id: string): Promise<string | null> {
  const r = await call(`/v1/drop/${id}`)
  if (r.status === 404) return null
  if (!r.ok) throw new RelayError(`The transfer service answered ${r.status}. Try again in a moment.`, r.status)
  return r.text()
}

/** Is it still waiting to be collected? */
export async function waiting(id: string): Promise<boolean> {
  const r = await call(`/v1/drop/${id}/exists`)
  return r.status === 204
}

export async function remove(id: string): Promise<void> {
  try {
    await call(`/v1/drop/${id}/delete`, { method: 'POST' })
  } catch {
    // it expires by itself after ten minutes
  }
}

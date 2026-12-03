/**
 * Pairing-code encryption. The code never leaves the device. Two things are made from it with a slow
 * key stretch: a lookup id (so the relay can file the blob) and an AES-GCM key. The relay sees only
 * the id and ciphertext, and cannot work back to the code.
 */
const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ' // no I, L, O, U: easy to read and type
export const CODE_LENGTH = 10 // 50 bits
const ITERATIONS = 300_000
const SALT = new TextEncoder().encode('unprocrastinator-transfer-v1')
const MAX_PLAINTEXT = 64 * 1024 * 1024

/** A random 10-character code. */
export function makeCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(CODE_LENGTH))
  return Array.from(bytes, (b) => ALPHABET[b % 32]).join('') // 256 is a multiple of 32, so no bias
}

/** "K7M2Q9XW4B" -> "K7M2Q-9XW4B" */
export function formatCode(code: string): string {
  return code.length > 5 ? `${code.slice(0, 5)}-${code.slice(5)}` : code
}

/** Tidy what a person typed. Returns null if it cannot be a code. */
export function normalizeCode(input: string): string | null {
  const c = input
    .toUpperCase()
    .replace(/[^0-9A-Z]/g, '')
    .replace(/O/g, '0')
    .replace(/[IL]/g, '1')
  return c.length === CODE_LENGTH && [...c].every((ch) => ALPHABET.includes(ch)) ? c : null
}

const hex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('')

export function toBase64(bytes: Uint8Array): string {
  let s = ''
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return btoa(s)
}
export function fromBase64(text: string): Uint8Array {
  const s = atob(text)
  const out = new Uint8Array(s.length)
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i)
  return out
}

export async function derive(code: string): Promise<{ id: string; key: CryptoKey }> {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveBits'])
  const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: SALT, iterations: ITERATIONS }, base, 384))
  const key = await crypto.subtle.importKey('raw', bits.slice(16, 48), 'AES-GCM', false, ['encrypt', 'decrypt'])
  return { id: hex(bits.slice(0, 16)), key }
}

async function pipe(bytes: Uint8Array, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const out = new Response(new Blob([bytes as BlobPart]).stream().pipeThrough(stream))
  return new Uint8Array(await out.arrayBuffer())
}

/** Compress (when the device can), encrypt and wrap as text for the relay. */
export async function seal(code: string, plaintext: string): Promise<{ id: string; blob: string }> {
  const { id, key } = await derive(code)
  let data: Uint8Array = new TextEncoder().encode(plaintext)
  let flags = 0
  if (typeof CompressionStream !== 'undefined') {
    data = await pipe(data, new CompressionStream('gzip'))
    flags = 1
  }
  const header = new Uint8Array([1, flags])
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: header }, key, data as BufferSource))
  const out = new Uint8Array(2 + 12 + ct.length)
  out.set(header, 0)
  out.set(iv, 2)
  out.set(ct, 14)
  return { id, blob: toBase64(out) }
}

export class WrongCodeError extends Error {}

/** Reverse of seal. Throws WrongCodeError if the code is wrong or the data was changed. */
export async function open(code: string, blob: string): Promise<string> {
  const { key } = await derive(code)
  let raw: Uint8Array
  try {
    raw = fromBase64(blob)
  } catch {
    throw new WrongCodeError('Unreadable data')
  }
  if (raw.length < 30 || raw[0] !== 1) throw new WrongCodeError('Unknown format')
  const header = raw.slice(0, 2)
  let data: Uint8Array
  try {
    data = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: raw.slice(2, 14), additionalData: header }, key, raw.slice(14) as BufferSource))
  } catch {
    throw new WrongCodeError('Wrong code')
  }
  if (header[1] === 1) {
    if (typeof DecompressionStream === 'undefined') throw new Error('This device cannot read compressed transfers')
    data = await pipe(data, new DecompressionStream('gzip'))
  }
  if (data.length > MAX_PLAINTEXT) throw new Error('Transfer is too large')
  return new TextDecoder().decode(data)
}

import { LEGAL_VERSION } from '../components/legalVersion'

const KEY = 'hp-eula'

export interface Acceptance {
  /** which text was agreed to */
  v: string
  /** when, ISO time */
  at: string
}

/** What this device agreed to, if anything. Kept per device on purpose: it is never moved or synced. */
export function getAcceptance(): Acceptance | null {
  try {
    const a = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    return a && typeof a.v === 'string' && typeof a.at === 'string' ? a : null
  } catch {
    return null
  }
}

/** True when this device has agreed to the CURRENT text. */
export const hasAgreed = () => getAcceptance()?.v === LEGAL_VERSION

export function recordAgreement(): Acceptance {
  const a: Acceptance = { v: LEGAL_VERSION, at: new Date().toISOString() }
  try {
    localStorage.setItem(KEY, JSON.stringify(a))
  } catch {
    // private mode or blocked storage: it will simply ask again next time
  }
  return a
}

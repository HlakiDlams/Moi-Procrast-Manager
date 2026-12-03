import { EULA, EULA_EFFECTIVE } from './eula'
import { PRIVACY } from './privacy'

/** One line on what changed, shown to people who agreed to an earlier version. Keep it up to date when you edit the texts. */
export const LEGAL_CHANGES =
  'The privacy policy is now part of what you agree to, so a change to it asks you again too. It now also says your information may be processed outside South Africa, and that outside links have their own policies.'

/**
 * Identifies these exact texts (agreement AND privacy policy). It is worked out from the words themselves,
 * so ANY edit to either, even a typo, makes every device ask for agreement again. Nothing to remember to bump.
 */
export const LEGAL_VERSION = (() => {
  const text = JSON.stringify([EULA_EFFECTIVE, EULA, PRIVACY])
  let h = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return (h >>> 0).toString(16).padStart(8, '0')
})()

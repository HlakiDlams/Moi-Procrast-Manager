import type { Unit } from '../types'
import { MORE1 } from './more1'
import { MORE2 } from './more2'
import { MORE3 } from './more3'
import { MORE4 } from './more4'

/** Every extra unit added after the first release, keyed by course id. */
export const MORE_UNITS: Record<string, Unit[]> = { ...MORE1, ...MORE2, ...MORE3, ...MORE4 }

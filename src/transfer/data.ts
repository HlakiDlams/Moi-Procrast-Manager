import { db } from '../lib/db'
import { loadRestorePoint, saveRestorePoint } from './restorePoint'

/** Settings that belong to one device and are never moved: display, AI service and consent. */
const DEVICE_SETTINGS = ['uiScale', 'theme', 'mode', 'aiProvider', 'aiBaseUrl', 'mistralTextModel', 'mistralVisionModel', 'aiPhotoConsent']
const API_KEY = 'mistralApiKey'
/** Alarms set in a phone's Clock app only make sense on that phone. */
const LOCAL_ONLY_TABLES = ['alarms']
const FORMAT = 'ups-transfer'

export interface TransferSummary {
  device: string
  at: string
  lessons: number
  entries: number
}

function deviceName() {
  if (window.desktop) return 'Windows app'
  const ua = navigator.userAgent
  if (/Android/i.test(ua)) return 'Android phone'
  if (/iPhone|iPad/i.test(ua)) return 'iPhone or iPad'
  return 'Browser'
}

/** Everything that moves, as JSON text. The API key is left out unless asked for. */
export async function buildTransfer(includeApiKey: boolean): Promise<string> {
  const tables: Record<string, unknown[]> = {}
  for (const t of db.tables) {
    if (LOCAL_ONLY_TABLES.includes(t.name)) continue
    let rows = await t.toArray()
    if (t.name === 'settings') rows = rows.filter((r: { key: string }) => !DEVICE_SETTINGS.includes(r.key) && (r.key !== API_KEY || includeApiKey))
    tables[t.name] = rows
  }
  return JSON.stringify({ format: FORMAT, v: 1, dbVersion: db.verno, at: new Date().toISOString(), device: deviceName(), tables })
}

interface Transfer {
  format: string
  v: number
  dbVersion: number
  at: string
  device: string
  tables: Record<string, unknown[]>
}

/** Check the text really is a transfer from this app, and say what is in it. */
export function inspect(text: string): { data: Transfer; summary: TransferSummary } {
  let data: Transfer
  try {
    data = JSON.parse(text)
  } catch {
    throw new Error('That transfer is damaged.')
  }
  if (data?.format !== FORMAT || data.v !== 1 || typeof data.tables !== 'object' || data.tables === null) throw new Error('That is not a transfer from Un-procrast-inator.')
  if (typeof data.dbVersion === 'number' && data.dbVersion > db.verno) throw new Error('That data comes from a newer version of the app. Update the app on this device first.')
  const tables = data.tables
  const count = (n: string) => (Array.isArray(tables[n]) ? tables[n].length : 0)
  return {
    data,
    summary: {
      device: String(data.device ?? 'Another device').slice(0, 40),
      at: String(data.at ?? ''),
      lessons: count('lessons'),
      entries: count('xp') + count('blocks') + count('water') + count('moods') + count('workouts'),
    },
  }
}

/** Replace this device's data with the transfer. The previous data is kept as a restore point. */
export async function applyTransfer(data: Transfer, keepRestorePoint = true): Promise<void> {
  if (keepRestorePoint) await saveRestorePoint(await buildTransfer(false))
  const importing = data.tables
  const known = new Map(db.tables.map((t) => [t.name, t]))
  for (const [name, rows] of Object.entries(importing)) {
    if (!known.has(name) || LOCAL_ONLY_TABLES.includes(name)) continue
    if (!Array.isArray(rows) || rows.some((r) => typeof r !== 'object' || r === null)) throw new Error('That transfer is damaged.')
  }
  await db.transaction('rw', db.tables, async () => {
    for (const t of db.tables) {
      const rows = importing[t.name]
      if (!Array.isArray(rows) || LOCAL_ONLY_TABLES.includes(t.name)) continue
      if (t.name === 'settings') {
        const keep = (await t.toArray()).filter((r: { key: string }) => DEVICE_SETTINGS.includes(r.key) || (r.key === API_KEY && !rows.some((x) => (x as { key?: string }).key === API_KEY)))
        await t.clear()
        await t.bulkAdd(rows.filter((r) => !DEVICE_SETTINGS.includes((r as { key?: string }).key ?? '')))
        await t.bulkPut(keep)
      } else {
        await t.clear()
        await t.bulkAdd(rows)
      }
    }
  })
}

/** Put the data from before the last transfer back. */
export async function undoLastTransfer(): Promise<boolean> {
  const p = await loadRestorePoint()
  if (!p) return false
  await applyTransfer(inspect(p.json).data, false)
  return true
}

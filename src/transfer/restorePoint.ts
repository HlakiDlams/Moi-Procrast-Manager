/** One saved copy of this device's data from just before a transfer replaced it, so a transfer can be undone. */
const DB = 'hp-restore'

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open(DB, 1)
    r.onupgradeneeded = () => r.result.createObjectStore('p')
    r.onsuccess = () => resolve(r.result)
    r.onerror = () => reject(r.error)
  })
}

async function run<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open()
  try {
    return await new Promise<T>((resolve, reject) => {
      const req = fn(db.transaction('p', mode).objectStore('p'))
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    })
  } finally {
    db.close()
  }
}

export interface RestorePoint {
  at: string
  json: string
}

export const saveRestorePoint = (json: string) => run('readwrite', (s) => s.put({ at: new Date().toISOString(), json } satisfies RestorePoint, 'last'))
export const loadRestorePoint = () => run<RestorePoint | undefined>('readonly', (s) => s.get('last'))
export const clearRestorePoint = () => run('readwrite', (s) => s.delete('last'))

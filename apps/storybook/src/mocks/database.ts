interface StoredRow {
  readonly source: string
  readonly value: unknown
}

export interface MockTable<T> {
  readonly read: () => Promise<T>
  readonly update: (change: (current: T) => T) => Promise<T>
}

const storeName = 'tables'

let connection: Promise<IDBDatabase> | undefined

const connect = () => {
  connection ??= new Promise((resolve, reject) => {
    const request = indexedDB.open('tc96-mock-api', 1)
    request.onupgradeneeded = () => request.result.createObjectStore(storeName)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
  return connection
}

const transact = async (work: (store: IDBObjectStore) => void) => {
  const transaction = (await connect()).transaction(storeName, 'readwrite')
  return new Promise<void>((resolve, reject) => {
    transaction.oncomplete = () => resolve()
    transaction.onabort = () => reject(transaction.error)
    work(transaction.objectStore(storeName))
  })
}

/** A table of the mocked API, kept in IndexedDB so it outlives the page and the local storage. It starts over from `seed` when the seed changes. */
export function mockTable<T>(name: string, seed: T): MockTable<T> {
  const source = JSON.stringify(seed)
  const update = async (change: (current: T) => T) => {
    let next = seed
    await transact((store) => {
      const request = store.get(name) as IDBRequest<StoredRow | undefined>
      request.onsuccess = () => {
        const row = request.result
        next = change(row?.source === source ? (row.value as T) : seed)
        store.put({ source, value: next } satisfies StoredRow, name)
      }
    })
    return next
  }
  return { read: () => update((current) => current), update }
}

export const clearMockTables = (names: readonly string[]) =>
  transact((store) => {
    for (const name of names) store.delete(name)
  })

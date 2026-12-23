import { entries } from './records/entries.ts'

const initialRecords = () => structuredClone({ entries })

/** The records the handlers read and write. A reload of the app starts them again. */
export const store = initialRecords()

export function resetStore() {
  Object.assign(store, initialRecords())
}

import { entries } from './records/inbox.ts'
import { matters } from './records/matters.ts'

const initialRecords = () => structuredClone({ entries, matters })

/** The records the handlers read and write. A reload of the app starts them again. */
export const store = initialRecords()

export function resetStore() {
  Object.assign(store, initialRecords())
}

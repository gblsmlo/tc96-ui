import { contacts } from './records/contacts.ts'
import { deals } from './records/deals.ts'
import { tasks } from './records/tasks.ts'

const initialRecords = () => structuredClone({ contacts, deals, tasks })

/** The records the handlers read and write. A reload of the app starts them again. */
export const store = initialRecords()

export function resetStore() {
  Object.assign(store, initialRecords())
}

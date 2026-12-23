import { accounts, cards } from './records/accounts.ts'
import { budgetLines } from './records/budget.ts'
import { categories, tags } from './records/categories.ts'
import { closings } from './records/closings.ts'
import { goals } from './records/goals.ts'
import {
  notificationPreferences,
  notifications,
} from './records/notifications.ts'
import {
  invites,
  members,
  organizations,
  people,
  workspaces,
} from './records/organization.ts'
import { transactions } from './records/transactions.ts'

export interface StoredSession {
  personId: string
  /** Null for a person who has no organization yet. */
  workspaceId: string | null
}

const initialRecords = () => ({
  ...structuredClone({
    accounts,
    budgetLines,
    cards,
    categories,
    closings,
    goals,
    invites,
    members,
    notificationPreferences,
    notifications,
    organizations,
    people,
    tags,
    transactions,
    workspaces,
  }),
  /** Null when signed out. */
  session: {
    personId: 'helena',
    workspaceId: 'ws-casa',
  } as StoredSession | null,
})

/** The records the handlers read and write. A reload of the app starts them again. */
export const store = initialRecords()

export function resetStore() {
  Object.assign(store, initialRecords())
}

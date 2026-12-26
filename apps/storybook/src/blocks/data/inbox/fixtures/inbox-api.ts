import {
  type InboxCategory,
  type InboxReceivedFilter,
  inboxKindsByCategory,
} from '@tc96/blocks/data/inbox/inbox-1'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { inbox1DefinitionPtBr } from './inbox-1-definition-texts.ts'
import { entries, type InboxFixtureEntry, receivedLimit } from './inbox.ts'

export const inboxResource: CollectionResource<InboxFixtureEntry> = {
  definition: inbox1DefinitionPtBr,
  directedSorts: ['newest', 'oldest', 'unread'],
  fields: {
    newest: 'minutesAgo',
    oldest: ({ minutesAgo }) => -minutesAgo,
    unread: ({ minutesAgo, read }) => (read ? 1e9 : 0) + minutesAgo,
  },
  inView: ({ kind }, { view }) =>
    view === null ||
    (inboxKindsByCategory[view as InboxCategory] as readonly string[]).includes(
      kind,
    ),
  matches: ({ minutesAgo, read }, filter, value) => {
    if (filter === 'read') return read === (value === 'read')
    if (filter === 'received')
      return minutesAgo < receivedLimit[value as InboxReceivedFilter]
    return undefined
  },
  path: '/api/inbox',
  records: entries,
  reduce: (records, { action, ids }) =>
    action === 'markRead'
      ? records.map((entry) =>
          ids?.includes(entry.id) ? { ...entry, read: true } : entry,
        )
      : undefined,
}

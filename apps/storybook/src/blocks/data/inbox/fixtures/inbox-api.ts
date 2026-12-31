import {
  type InboxCategory,
  type InboxReceivedFilter,
  inboxKindsByCategory,
} from '@tc96/blocks/data/inbox/inbox-1'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { entries, type InboxFixtureEntry, receivedLimit } from './inbox.ts'
import { inbox1Definition } from '@tc96/blocks/data/inbox/inbox-1'
import { withTexts } from '@tc96/core/texts'
import { inbox1Texts } from '@tc96/locales/pt-BR/blocks/data/inbox'

export const inboxResource: CollectionResource<InboxFixtureEntry> = {
  definition: withTexts(inbox1Definition, inbox1Texts),
  fields: {
    newest: ({ minutesAgo }) => -minutesAgo,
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

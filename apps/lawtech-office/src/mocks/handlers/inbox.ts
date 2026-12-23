import {
  type InboxCategory,
  type InboxKind,
  inboxKindsByCategory,
  type InboxReceivedFilter,
  type InboxSort,
} from '@tc96/blocks/data/inbox/inbox-1'
import { http, HttpResponse } from 'msw/http'
import { listPage } from '../list-page.ts'
import { changes, type InboxRecord, previousPeriod } from '../records/inbox.ts'
import { store } from '../store.ts'

const minutesSince: Record<InboxReceivedFilter, number> = {
  last30: 30 * 24 * 60,
  last7: 7 * 24 * 60,
  today: 15 * 60,
}

const categories = Object.entries(inboxKindsByCategory) as [
  InboxCategory,
  readonly InboxKind[],
][]

const rules = {
  filters: {
    category: (entry: InboxRecord) =>
      categories
        .filter(([, kinds]) => kinds.includes(entry.kind))
        .map(([category]) => category),
    kind: (entry: InboxRecord) => [entry.kind],
    read: (entry: InboxRecord) => [entry.read ? 'read' : 'unread'],
    received: (entry: InboxRecord) =>
      Object.entries(minutesSince)
        .filter(([, minutes]) => entry.minutesAgo < minutes)
        .map(([received]) => received),
  },
  sorts: {},
}

const orders: Record<InboxSort, (a: InboxRecord, b: InboxRecord) => number> = {
  newest: (a, b) => a.minutesAgo - b.minutesAgo,
  oldest: (a, b) => b.minutesAgo - a.minutesAgo,
  unread: (a, b) =>
    Number(a.read) - Number(b.read) || a.minutesAgo - b.minutesAgo,
}

const sorted = (request: Request) => {
  const [sort] = (new URL(request.url).searchParams.get('sort') ?? '').split(
    ':',
  )
  return store.entries.toSorted(orders[(sort || 'newest') as InboxSort])
}

const countOf = (holds: (entry: InboxRecord) => boolean) =>
  store.entries.filter(holds).length

const unreadOf = (...kinds: InboxKind[]) =>
  countOf((entry) => !entry.read && kinds.includes(entry.kind))

const ofKinds = (...kinds: InboxKind[]) =>
  countOf((entry) => kinds.includes(entry.kind))

export const inboxHandlers = [
  http.get('/api/inbox', ({ request }) =>
    HttpResponse.json({
      ...listPage(sorted(request), request, rules),
      counts: {
        all: store.entries.length,
        ...Object.fromEntries(
          categories.map(([category, kinds]) => [category, ofKinds(...kinds)]),
        ),
      },
    }),
  ),
  http.get('/api/inbox/summary', () =>
    HttpResponse.json({
      previousPeriod,
      stats: {
        deadlinesAtRisk: {
          change: changes.deadlinesAtRisk,
          value: ofKinds('deadline-at-risk', 'deadline-stalled'),
        },
        fatalDeadlines: {
          change: changes.fatalDeadlines,
          value: ofKinds('deadline-fatal'),
        },
        unread: {
          change: changes.unread,
          value: countOf((entry) => !entry.read),
        },
        unreadPublications: {
          change: changes.unreadPublications,
          value: unreadOf('publication'),
        },
      },
    }),
  ),
  http.patch('/api/inbox', async ({ request }) => {
    const { ids, read } = (await request.json()) as {
      ids: string[]
      read: boolean
    }
    store.entries = store.entries.map((entry) =>
      ids.includes(entry.id) ? { ...entry, read } : entry,
    )
    return HttpResponse.json(store.entries.filter(({ id }) => ids.includes(id)))
  }),
]

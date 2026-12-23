import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import type { InboxCategory, InboxEntry } from '@tc96/blocks/data/inbox/inbox-1'
import { request, send } from './http.ts'
import { type ListPage, listParams, type ListState } from './list.ts'

export interface InboxList extends ListPage<InboxEntry> {
  counts: Record<'all' | InboxCategory, number>
}

export interface InboxStat {
  change: number
  value: number
}

export interface InboxSummary {
  previousPeriod: string
  stats: Record<
    'deadlinesAtRisk' | 'fatalDeadlines' | 'unread' | 'unreadPublications',
    InboxStat
  >
}

export const inboxKey = ['inbox'] as const

export const inboxQuery = (state: ListState & { view: string | null }) => {
  const query = listParams(state)
  if (state.view && state.view !== 'all') query.set('category', state.view)
  const params = query.toString()
  return queryOptions({
    placeholderData: keepPreviousData,
    queryFn: () => request<InboxList>(`/api/inbox?${params}`),
    queryKey: [...inboxKey, 'list', params],
  })
}

export const inboxSummaryQuery = queryOptions({
  queryFn: () => request<InboxSummary>('/api/inbox/summary'),
  queryKey: [...inboxKey, 'summary'],
})

export const markEntries = (change: {
  ids: readonly string[]
  read: boolean
}) => send<InboxEntry[]>('PATCH', '/api/inbox', change)

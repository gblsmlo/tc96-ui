import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { type ActivityValue, defaultActivityValue } from '@tc96/patterns'
import { useState } from 'react'
import {
  type RecordActivityPage,
  recordActivityPath,
} from './record-activity-api.ts'
import type { PageArgs } from './record-single-story.tsx'

const activitiesPerLoad = 5

const send = async (input: string, init?: RequestInit) => {
  const response = await fetch(input, init)
  if (!response.ok) throw new Error(`${input}: ${response.status}`)
  return response
}

const post = (input: string, body: string) =>
  send(input, {
    body: JSON.stringify({ body }),
    headers: { 'Content-Type': 'application/json' },
    method: 'POST',
  })

const queryOf = ({ filters, sort }: ActivityValue, limit: number) =>
  new URLSearchParams([
    ...(filters.kind ?? []).map((kind) => ['kind', kind]),
    ...(filters.actor ?? []).map((actor) => ['actor', actor]),
    ...(sort ? [['sort', sort]] : []),
    ['limit', String(limit)],
  ]).toString()

/** The activity of a record page from the mocked server, which filters, sorts and pages it. The grouping stays in the screen: the feed draws it. */
export function useRecordActivity(record: string, args: PageArgs): PageArgs {
  const path = recordActivityPath(record)
  const client = useQueryClient()
  const [value, setValue] = useState<ActivityValue>(() =>
    args.schemas
      ? defaultActivityValue(args.schemas.activity)
      : { filters: {} },
  )
  const [limit, setLimit] = useState(activitiesPerLoad)
  const query = queryOf(value, limit)
  const { data, isError, isPending, isPlaceholderData, refetch } = useQuery({
    placeholderData: keepPreviousData,
    queryFn: async () =>
      (await send(`${path}?${query}`)).json() as Promise<RecordActivityPage>,
    queryKey: [path, query],
    refetchOnWindowFocus: false,
  })
  const refresh = () => client.invalidateQueries({ queryKey: [path] })

  return {
    ...args,
    activities: data?.entries,
    activityLoadingMore: isPlaceholderData,
    activityReadIds: data?.readIds,
    activitySeenAt: data?.seenAt,
    activityValue: value,
    error: args.error || isError,
    onActivityEntryRead: async (id) => {
      args.onActivityEntryRead?.(id)
      await send(`${path}/read/${id}`, { method: 'PUT' })
      await refresh()
    },
    onActivityLoadMore: data?.hasMore
      ? () => {
          args.onActivityLoadMore?.()
          setLimit(limit + activitiesPerLoad)
        }
      : undefined,
    onActivityRead: async () => {
      args.onActivityRead?.()
      await send(`${path}/seen`, { method: 'PUT' })
      await refresh()
    },
    onActivityValueChange: (next) => {
      args.onActivityValueChange?.(next)
      setValue(next)
    },
    onComment: async (body) => {
      await args.onComment?.(body)
      await post(`${path}/comments`, body)
      await refresh()
    },
    onReply: async (commentId, body) => {
      await args.onReply?.(commentId, body)
      await post(`${path}/comments/${commentId}/replies`, body)
      await refresh()
    },
    onRetry: () => {
      args.onRetry?.()
      void refetch()
    },
    pending: args.pending || isPending,
  }
}

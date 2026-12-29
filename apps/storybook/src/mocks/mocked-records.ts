import type { StoryContext } from '@storybook/react-vite'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { delay, http, HttpResponse, type JsonBodyType } from 'msw'
import { useCallback } from 'react'
import { apiUrl, fetchJson } from './api.ts'

export const LOAD_DELAY = 2000

/** A story whose records under `path` arrive from the mocked server after `LOAD_DELAY`. */
export const loadingStory = (path: string, records: JsonBodyType) => ({
  beforeEach: ({ msw }: Pick<StoryContext, 'msw'>) => {
    msw.use(
      http.get(apiUrl(path), async () => {
        await delay(LOAD_DELAY)
        return HttpResponse.json(records)
      }),
    )
  },
  tags: ['msw'],
})

/** The records under `path`, held in the query cache. With `initial` they are there from the start and nothing is fetched. */
export function useMockedRecords<T>(
  path: string,
  { initial, pending }: Readonly<{ initial?: T | undefined; pending: T }>,
) {
  const client = useQueryClient()
  const { data, isPending } = useQuery({
    queryFn: () => fetchJson<T>(path),
    queryKey: [path],
    staleTime: Number.POSITIVE_INFINITY,
    ...(initial === undefined ? {} : { initialData: initial }),
  })
  const update = useCallback(
    (change: (current: T) => T) => {
      client.setQueryData<T>([path], (current) =>
        current === undefined ? current : change(current),
      )
    },
    [client, path],
  )

  return { loading: isPending, records: data ?? pending, update }
}

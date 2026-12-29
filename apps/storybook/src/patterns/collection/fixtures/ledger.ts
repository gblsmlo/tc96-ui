import { useInfiniteQuery } from '@tanstack/react-query'
import type { StoryContext } from '@storybook/react-vite'
import { delay, http, HttpResponse } from 'msw'
import { useMemo } from 'react'
import { apiUrl, fetchJson } from '../../../mocks/api.ts'

export interface Transaction {
  amount: number
  id: string
  memo: string
}

export const LEDGER_PAGE_SIZE = 25

const path = '/patterns/ledger'

const transactionsFrom = (start: number, count: number): Transaction[] =>
  Array.from({ length: count }, (_, index) => ({
    amount: (start + index) * 10,
    id: `tx-${start + index + 1}`,
    memo: `Lançamento ${start + index + 1}`,
  }))

/** A story whose ledger fetches its next pages from the mocked server. */
export const pagedLedgerStory = {
  beforeEach: ({ msw }: Pick<StoryContext, 'msw'>) => {
    msw.use(
      http.get(apiUrl(path), async ({ request }) => {
        const start = Number(new URL(request.url).searchParams.get('start'))
        await delay(150)
        return HttpResponse.json(transactionsFrom(start, LEDGER_PAGE_SIZE))
      }),
    )
  },
  tags: ['msw'],
}

/** The first page is there from the start; only `fetchNextPage` calls the server. */
export function useLedger(initialCount: number) {
  const { data, fetchNextPage, isFetchingNextPage } = useInfiniteQuery({
    getNextPageParam: (_last, pages: Transaction[][]) => pages.flat().length,
    initialData: {
      pageParams: [0],
      pages: [transactionsFrom(0, initialCount)],
    },
    initialPageParam: 0,
    queryFn: ({ pageParam }) =>
      fetchJson<Transaction[]>(`${path}?start=${pageParam}`),
    queryKey: [path, initialCount],
    staleTime: Number.POSITIVE_INFINITY,
  })
  const transactions = useMemo(() => data.pages.flat(), [data])

  return {
    fetchNextPage: () => void fetchNextPage({ cancelRefetch: false }),
    isFetchingNextPage,
    transactions,
  }
}

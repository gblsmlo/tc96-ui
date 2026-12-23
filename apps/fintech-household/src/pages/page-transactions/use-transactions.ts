import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { initialCollectionState } from '@tc96/ui/web'
import { useState } from 'react'
import { notificationsQuery } from '../../api/notifications.ts'
import {
  changeTransaction,
  createEntry,
  createTransfer,
  type DeleteScope,
  deleteTransaction,
  type NewTransfer,
  type TransactionChange,
  transactionCatalogsQuery,
  transactionsQuery,
} from '../../api/transactions.ts'
import type { Month, NewEntry } from '../../domain/types.ts'
import { useWorkspace } from '../../shell/session.tsx'
import { definitions } from './collection.tsx'

const initialState = initialCollectionState(definitions.home.write)

export function useTransactions(month: Month) {
  const queryClient = useQueryClient()
  const { id: workspaceId } = useWorkspace()
  const [state, setState] = useState(initialState)
  const [search, setSearch] = useState('')
  const list = useQuery(
    transactionsQuery({ month, search, state, workspaceId }),
  )
  const catalogs = useQuery(transactionCatalogsQuery(workspaceId))

  const toFirstPage = () => setState((current) => ({ ...current, page: 1 }))
  const write = {
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: [workspaceId] }),
        queryClient.invalidateQueries({
          queryKey: notificationsQuery.queryKey,
        }),
      ])
    },
  }
  const create = useMutation({
    ...write,
    mutationFn: (entry: NewEntry) => createEntry(workspaceId, entry),
  })
  const transfer = useMutation({
    ...write,
    mutationFn: (values: NewTransfer) => createTransfer(workspaceId, values),
  })
  const change = useMutation({
    ...write,
    mutationFn: ({ id, ...values }: TransactionChange & { id: string }) =>
      changeTransaction(workspaceId, id, values),
  })
  const remove = useMutation({
    ...write,
    mutationFn: ({ id, scope }: { id: string; scope: DeleteScope }) =>
      deleteTransaction(workspaceId, id, scope),
  })

  return {
    catalogs: catalogs.data,
    change,
    create,
    error:
      (list.isError && !list.isFetching) ||
      (catalogs.isError && !catalogs.isFetching),
    onStateChange: setState,
    page: list.data,
    pending: list.isPending || list.isPlaceholderData || catalogs.isPending,
    remove,
    retry: () => {
      void list.refetch()
      void catalogs.refetch()
    },
    search,
    setSearch: (next: string) => {
      setSearch(next)
      toFirstPage()
    },
    state,
    toFirstPage,
    transfer,
  }
}

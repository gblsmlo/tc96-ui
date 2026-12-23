import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  finance1Definition,
  finance1Parts,
  type FinancePartsOptions,
} from '@tc96/blocks/data/finance/finance-1'
import {
  defineCollection,
  defineCollectionParts,
  extendCollection,
  initialCollectionState,
} from '@tc96/ui/web'
import { useState } from 'react'
import {
  createEntry,
  entriesKey,
  entriesQuery,
  entryCatalogsQuery,
  entrySummaryQuery,
  settleEntry,
} from '../../api/entries.ts'
import { entriesVocabulary } from '../../vocabulary.ts'

// The page creates from its header: the list offers no create, selection or saved preference.
export const entriesDefinition = defineCollection({
  ...extendCollection(finance1Definition, { change: entriesVocabulary }),
  create: undefined,
  savePreference: false,
  selection: false,
  views: { ...finance1Definition.views, saved: false },
})

export const entriesParts = defineCollectionParts<
  typeof entriesDefinition,
  FinancePartsOptions
>(entriesDefinition, { ...finance1Parts, slots: undefined })

export const initialEntriesState = initialCollectionState(entriesDefinition)

export function useEntries() {
  const queryClient = useQueryClient()
  const [state, setState] = useState(initialEntriesState)
  const entries = useQuery(entriesQuery(state))
  const summary = useQuery(entrySummaryQuery)
  const catalogs = useQuery(entryCatalogsQuery)

  const write = {
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: [...entriesKey, 'list'] }),
  }
  const create = useMutation({ ...write, mutationFn: createEntry })
  const settle = useMutation({ ...write, mutationFn: settleEntry })

  return {
    catalogs: catalogs.data,
    create: create.mutateAsync,
    error: entries.isError && !entries.isFetching,
    onStateChange: setState,
    page: entries.data,
    pending: entries.isPending || entries.isPlaceholderData,
    retry: () => void entries.refetch(),
    settle: settle.mutate,
    state,
    summary: {
      data: summary.data,
      error: summary.isError && !summary.isFetching,
      pending: summary.isPending,
      retry: () => void summary.refetch(),
    },
    writeFailed: settle.isError,
  }
}

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { type CrmLead, type Crm3Props } from '@tc96/blocks/data/crm/crm-3'
import { extendCollection, initialCollectionState } from '@tc96/ui/web'
import { useState } from 'react'
import {
  changeDeal,
  createDeal,
  dealCatalogsQuery,
  dealsKey,
  dealsQuery,
} from '../../api/deals.ts'
import { dealsVocabulary } from '../../vocabulary.ts'
import { crm3DefinitionPtBr } from '../../texts/crm-3-definition.ts'

const { selection: _selection, ...definition } = extendCollection(
  crm3DefinitionPtBr,
  { change: dealsVocabulary },
)

export const dealsDefinition = definition

export const initialDealsState = initialCollectionState(dealsDefinition)

type DealsAction = Parameters<
  NonNullable<Crm3Props<typeof dealsDefinition>['onAction']>
>[0]

const fieldOfGroup = { owner: 'ownerId', stage: 'stageId' } as const

export function useDeals({
  onCreate,
  onOpen,
}: {
  onCreate: (stageId?: string) => void
  onOpen: (dealId: string) => void
}) {
  const queryClient = useQueryClient()
  const [state, setState] = useState(initialDealsState)
  const deals = useQuery(dealsQuery(state))
  const catalogs = useQuery(dealCatalogsQuery)

  const write = {
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: [...dealsKey, 'list'] }),
  }
  const create = useMutation({ ...write, mutationFn: createDeal })
  const change = useMutation({ ...write, mutationFn: changeDeal })

  const onAction = (action: DealsAction) => {
    switch (action.type) {
      case 'create':
        return onCreate()
      case 'open':
        return onOpen(action.id)
      case 'retry':
        return void deals.refetch()
      case 'event':
        if (action.event === 'createInStage') onCreate(action.payload)
        return
      case 'edit':
        return change.mutate({
          id: action.id,
          values: { [action.field]: action.value as CrmLead['stageId'] },
        })
      case 'move':
        if (action.groupBy === 'origin') return
        return change.mutate({
          id: action.id,
          values: { [fieldOfGroup[action.groupBy]]: action.to },
        })
    }
  }

  return {
    catalogs: catalogs.data,
    create: create.mutateAsync,
    error: deals.isError && !deals.isFetching,
    onAction,
    onStateChange: setState,
    page: deals.data,
    pending: deals.isPending || deals.isPlaceholderData,
    state,
    writeFailed: change.isError,
  }
}

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  type Legal1Props,
  type LegalMatterKind,
  legal1Parts,
  legalMatterTakesPhase,
} from '@tc96/blocks/data/legal/legal-1'
import { initialCollectionState } from '@tc96/ui/web'
import { useState } from 'react'
import {
  changeMatters,
  createMatter,
  matterCatalogsQuery,
  type MatterChange,
  mattersKey,
  mattersQuery,
} from '../../api/matters.ts'
import { legal1DefinitionPtBr } from '../../texts/legal-1-definition.ts'

// The app stores no saved view. No matter has a closed situation.
const {
  filters: { situation: _situation, ...filters },
  savePreference: _savePreference,
  views,
  ...definition
} = legal1DefinitionPtBr

export const mattersDefinition = {
  ...definition,
  filters,
  views: { items: views.items },
}

export const mattersParts = legal1Parts

export const initialMattersState = initialCollectionState(mattersDefinition)

type MattersAction = Parameters<
  NonNullable<Legal1Props<typeof mattersDefinition>['onAction']>
>[0]

const fieldOfGroup = { owner: 'ownerId', stage: 'phaseId' } as const

function changeOfRun(
  action: string,
  choice: string | undefined,
): Omit<MatterChange, 'ids'> {
  switch (action) {
    case 'stage':
      return { values: { phaseId: choice } }
    case 'owner':
      return { values: { ownerId: choice } }
    case 'tags':
      return { addedTagId: choice, values: {} }
    default:
      return { values: { archived: action === 'archive' } }
  }
}

export function useMatters({
  onCreate,
  onOpen,
}: {
  onCreate: (kind: LegalMatterKind) => void
  onOpen: (matterId: string) => void
}) {
  const queryClient = useQueryClient()
  const [state, setState] = useState(initialMattersState)
  const matters = useQuery(mattersQuery(state))
  const catalogs = useQuery(matterCatalogsQuery)

  const write = {
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: [...mattersKey, 'list'] }),
  }
  const create = useMutation({ ...write, mutationFn: createMatter })
  const change = useMutation({ ...write, mutationFn: changeMatters })

  /** A card stays where it is when dropped on no value or on a phase of the other kind. */
  const move = (id: string, groupBy: 'owner' | 'stage', to: string | null) => {
    if (to === null) return
    if (groupBy === 'stage') {
      const matter = matters.data?.records.find((record) => record.id === id)
      const phase = catalogs.data?.phases.find((option) => option.id === to)
      if (!matter || !phase || !legalMatterTakesPhase(matter, phase)) return
    }
    change.mutate({ ids: [id], values: { [fieldOfGroup[groupBy]]: to } })
  }

  const onAction = (action: MattersAction) => {
    switch (action.type) {
      case 'create':
        return onCreate(action.option === 'matter' ? 'matter' : 'lawsuit')
      case 'open':
        return onOpen(action.id)
      case 'retry':
        return void matters.refetch()
      case 'edit':
        return change.mutate({
          ids: [action.id],
          values: { [action.field]: action.value },
        })
      case 'move':
        if (action.groupBy === 'kind') return
        return move(action.id, action.groupBy, action.to)
      case 'run':
        return change.mutate({
          ids: action.ids,
          ...changeOfRun(action.action, action.choice),
        })
    }
  }

  return {
    catalogs: catalogs.data,
    create: create.mutateAsync,
    error: matters.isError && !matters.isFetching,
    onAction,
    onStateChange: setState,
    page: matters.data,
    pending: matters.isPending || matters.isPlaceholderData,
    state,
    writeFailed: change.isError,
  }
}

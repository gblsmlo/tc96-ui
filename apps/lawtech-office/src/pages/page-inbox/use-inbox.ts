import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { type Inbox1Props } from '@tc96/blocks/data/inbox/inbox-1'
import { extendCollection, initialCollectionState } from '@tc96/ui/web'
import { useState } from 'react'
import {
  inboxKey,
  inboxQuery,
  inboxSummaryQuery,
  markEntries,
} from '../../api/inbox.ts'
import { inboxVocabulary } from '../../vocabulary.ts'
import { inbox1DefinitionPtBr } from '../../texts/inbox-1-definition.ts'

export const inboxDefinition = extendCollection(inbox1DefinitionPtBr, {
  change: inboxVocabulary,
})

export const initialInboxState = initialCollectionState(inboxDefinition)

type InboxAction = Parameters<
  NonNullable<Inbox1Props<typeof inboxDefinition>['onAction']>
>[0]

export function useInbox() {
  const queryClient = useQueryClient()
  const [state, setState] = useState(initialInboxState)
  const inbox = useQuery(inboxQuery(state))
  const summary = useQuery(inboxSummaryQuery)
  const mark = useMutation({
    mutationFn: markEntries,
    onSettled: () => queryClient.invalidateQueries({ queryKey: inboxKey }),
  })
  const retrySummary = () => void summary.refetch()

  const onAction = (action: InboxAction) => {
    switch (action.type) {
      case 'retry':
        retrySummary()
        return void inbox.refetch()
      case 'edit':
        return mark.mutate({ ids: [action.id], read: action.value === true })
      case 'run':
        if (action.action === 'markRead')
          mark.mutate({ ids: action.ids, read: true })
    }
  }

  return {
    error: inbox.isError && !inbox.isFetching,
    markFailed: mark.isError,
    onAction,
    onStateChange: setState,
    page: inbox.data,
    pending: inbox.isPending || inbox.isPlaceholderData,
    retrySummary,
    state,
    summary: summary.data,
    summaryFailed: summary.isError && !summary.isFetching,
  }
}

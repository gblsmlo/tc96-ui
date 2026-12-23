import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  type Inbox1Props,
  inbox1Definition,
} from '@tc96/blocks/data/inbox/inbox-1'
import { initialCollectionState } from '@tc96/ui/web'
import { useState } from 'react'
import {
  inboxKey,
  inboxQuery,
  inboxSummaryQuery,
  markEntries,
} from '../../api/inbox.ts'

export const initialInboxState = initialCollectionState(inbox1Definition)

type InboxAction = Parameters<NonNullable<Inbox1Props['onAction']>>[0]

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

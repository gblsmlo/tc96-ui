import { ArrowSquareOutIcon, EnvelopeOpenIcon } from '@phosphor-icons/react'
import type { ActionBarGroup } from '@tc96/ui/patterns/action-bar/components/action-bar'
import { opensEntry } from './inbox-fields'
import type { InboxEntry, InboxLabels } from './types'

export interface InboxSelectionActionsOptions {
  clearSelection: () => void
  labels: InboxLabels
  onMarkRead?: (entryIds: string[]) => void
  onOpen?: (entryId: string) => void
  selectedRows: readonly InboxEntry[]
}

export function createInboxSelectionActions({
  clearSelection,
  labels,
  onMarkRead,
  onOpen,
  selectedRows,
}: InboxSelectionActionsOptions): ActionBarGroup<InboxEntry>[] {
  const [only] = selectedRows.length === 1 ? selectedRows : []
  const unreadIds = selectedRows
    .filter((entry) => !entry.read)
    .map((entry) => entry.id)

  const items: ActionBarGroup<InboxEntry>['items'] = [
    ...(onOpen
      ? [
          {
            disabled: !only || !opensEntry(only),
            icon: <ArrowSquareOutIcon aria-hidden="true" />,
            id: 'open',
            label: labels.actions.open,
            onSelect: () => {
              if (!only || !opensEntry(only)) return
              clearSelection()
              onOpen(only.id)
            },
          },
        ]
      : []),
    ...(onMarkRead
      ? [
          {
            disabled: unreadIds.length === 0,
            icon: <EnvelopeOpenIcon aria-hidden="true" />,
            id: 'markRead',
            label: labels.actions.markRead,
            onSelect: () => {
              if (unreadIds.length === 0) return
              clearSelection()
              onMarkRead(unreadIds)
            },
          },
        ]
      : []),
  ]

  return items.length > 0 ? [{ id: 'entries', items }] : []
}

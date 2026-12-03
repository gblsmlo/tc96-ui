import { CheckIcon, UserPlusIcon } from '@phosphor-icons/react'
import type {
  ActionBarContext,
  ActionBarGroup,
} from '@tc96/ui/patterns/action-bar/components/action-bar'
import { supportTicketsStatuses } from './support-tickets-options'
import type {
  SupportPerson,
  SupportStatus,
  SupportTicket,
  SupportTicketsLabels,
} from './types'

const idsOf = ({ selectedRows }: ActionBarContext<SupportTicket>) =>
  selectedRows.map((ticket) => ticket.id)

export interface SupportTicketsSelectionActionsOptions {
  labels: SupportTicketsLabels
  onAssignOwner?: (ticketIds: string[], ownerId: string) => void
  onStatusUpdate?: (ticketIds: string[], status: SupportStatus) => void
  owners: readonly SupportPerson[]
}

export function createSupportTicketsSelectionActions({
  labels,
  onAssignOwner,
  onStatusUpdate,
  owners,
}: SupportTicketsSelectionActionsOptions): ActionBarGroup<SupportTicket>[] {
  const items: ActionBarGroup<SupportTicket>['items'] = []
  if (onAssignOwner && owners.length)
    items.push({
      icon: <UserPlusIcon aria-hidden="true" />,
      id: 'assign-owner',
      label: labels.assignOwner,
      submenu: [
        {
          items: owners.map((owner) => ({
            id: owner.id,
            label: owner.label,
            onSelect: (context) => onAssignOwner(idsOf(context), owner.id),
          })),
          label: labels.owner,
        },
      ],
    })
  if (onStatusUpdate)
    items.push({
      icon: <CheckIcon aria-hidden="true" />,
      id: 'update-status',
      label: labels.updateStatus,
      submenu: [
        {
          items: supportTicketsStatuses.map((status) => ({
            id: status,
            label: labels.statuses[status],
            onSelect: (context) => onStatusUpdate(idsOf(context), status),
          })),
          label: labels.newStatus,
        },
      ],
    })
  return items.length ? [{ id: 'bulk', items }] : []
}

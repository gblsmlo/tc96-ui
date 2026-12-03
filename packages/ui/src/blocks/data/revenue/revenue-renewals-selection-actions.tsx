import { ArrowRightIcon, UserPlusIcon } from '@phosphor-icons/react'
import type {
  ActionBarContext,
  ActionBarGroup,
} from '@tc96/ui/patterns/action-bar/components/action-bar'
import type {
  RevenueRenewal,
  RevenueRenewalsLabels,
  RevenueRenewalsPerson,
  RevenueRenewalsStage,
} from './types'

const stages: readonly RevenueRenewalsStage[] = [
  'preparing',
  'commercial-review',
  'legal-review',
  'signed',
]

const idsOf = ({ selectedRows }: ActionBarContext<RevenueRenewal>) =>
  selectedRows.map((renewal) => renewal.id)

export interface RevenueRenewalsSelectionActionsOptions {
  labels: RevenueRenewalsLabels
  onAssignOwner?: (renewalIds: string[], ownerId: string) => void
  onStageUpdate?: (renewalIds: string[], stage: RevenueRenewalsStage) => void
  owners: readonly RevenueRenewalsPerson[]
}

export function createRevenueRenewalsSelectionActions({
  labels,
  onAssignOwner,
  onStageUpdate,
  owners,
}: RevenueRenewalsSelectionActionsOptions): ActionBarGroup<RevenueRenewal>[] {
  const items: ActionBarGroup<RevenueRenewal>['items'] = []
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
  if (onStageUpdate)
    items.push({
      icon: <ArrowRightIcon aria-hidden="true" />,
      id: 'move-stage',
      label: labels.moveStage,
      submenu: [
        {
          items: stages.map((stage) => ({
            id: stage,
            label: labels.stages[stage],
            onSelect: (context) => onStageUpdate(idsOf(context), stage),
          })),
          label: labels.newStage,
        },
      ],
    })
  return items.length ? [{ id: 'bulk', items }] : []
}

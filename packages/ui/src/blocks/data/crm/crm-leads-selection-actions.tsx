import {
  ArchiveIcon,
  ArrowsLeftRightIcon,
  UserIcon,
} from '@phosphor-icons/react'
import type {
  ActionBarGroup,
  ActionBarItem,
} from '@tc96/ui/patterns/action-bar/components/action-bar'
import {
  activeCrmLeadsStages,
  canArchiveCrmLead,
  canEditCrmLead,
  canMoveCrmLead,
} from './crm-leads-options'
import type {
  CrmLead,
  CrmLeadsLabels,
  CrmLeadsPerson,
  CrmLeadsStage,
} from './types'

export interface CrmLeadsSelectionActionsOptions {
  labels: CrmLeadsLabels
  onBulkArchive?: (leadIds: string[]) => void
  onBulkOwnerChange?: (leadIds: string[], ownerId: string) => void
  onBulkStageChange?: (leadIds: string[], stageId: string) => void
  onDone: () => void
  owners: readonly CrmLeadsPerson[]
  selectedRows: readonly CrmLead[]
  stages: readonly CrmLeadsStage[]
}

const idsOf = (leads: readonly CrmLead[]) => leads.map((lead) => lead.id)

export function createCrmLeadsSelectionActions({
  labels,
  onBulkArchive,
  onBulkOwnerChange,
  onBulkStageChange,
  onDone,
  owners,
  selectedRows,
  stages,
}: CrmLeadsSelectionActionsOptions): ActionBarGroup<CrmLead>[] {
  const editable = selectedRows.filter(canEditCrmLead)
  if (editable.length === 0) return []
  const movable = idsOf(editable.filter(canMoveCrmLead))
  const archivable = idsOf(editable.filter(canArchiveCrmLead))
  const stageOptions = activeCrmLeadsStages(stages)
  const items: ActionBarItem<CrmLead>[] = []

  if (onBulkStageChange && stageOptions.length)
    items.push({
      disabled: movable.length === 0,
      icon: <ArrowsLeftRightIcon aria-hidden="true" />,
      id: 'stage',
      label: labels.moveToStage,
      submenu: [
        {
          id: 'stage',
          items: stageOptions.map((stage) => ({
            id: stage.id,
            label: stage.label,
            onSelect: () => {
              onBulkStageChange(movable, stage.id)
              onDone()
            },
          })),
        },
      ],
    })
  if (onBulkOwnerChange && owners.length)
    items.push({
      icon: <UserIcon aria-hidden="true" />,
      id: 'owner',
      label: labels.columns.owner,
      submenu: [
        {
          id: 'owner',
          items: owners.map((owner) => ({
            id: owner.id,
            label: owner.label,
            onSelect: () => {
              onBulkOwnerChange(idsOf(editable), owner.id)
              onDone()
            },
          })),
        },
      ],
    })
  if (onBulkArchive)
    items.push({
      disabled: archivable.length === 0,
      icon: <ArchiveIcon aria-hidden="true" />,
      id: 'archive',
      label: labels.archive,
      onSelect: () => {
        onBulkArchive(archivable)
        onDone()
      },
    })

  return items.length ? [{ id: 'bulk', items }] : []
}

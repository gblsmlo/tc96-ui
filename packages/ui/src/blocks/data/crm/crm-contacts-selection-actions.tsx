import { ArchiveIcon, BoxArrowUpIcon, ShapesIcon } from '@phosphor-icons/react'
import type {
  ActionBarGroup,
  ActionBarItem,
} from '@tc96/ui/patterns/action-bar/components/action-bar'
import type { CrmContactsRow } from './crm-contacts-fields'
import type { CrmContactsLabels, CrmContactsOption } from './types'

export interface CrmContactsSelectionActionsOptions {
  labels: CrmContactsLabels
  onBulkArchive?: (recordIds: string[]) => void
  onBulkSectorChange?: (recordIds: string[], sectorId: string) => void
  onBulkUnarchive?: (recordIds: string[]) => void
  onDone: () => void
  sectors: readonly CrmContactsOption[]
  selectedRows: readonly CrmContactsRow[]
}

export function createCrmContactsSelectionActions({
  labels,
  onBulkArchive,
  onBulkSectorChange,
  onBulkUnarchive,
  onDone,
  sectors,
  selectedRows,
}: CrmContactsSelectionActionsOptions): ActionBarGroup<CrmContactsRow>[] {
  const ids = selectedRows.map((item) => item.id)
  const idsWhere = (archived: boolean) =>
    selectedRows
      .filter((item) => item.archived === archived)
      .map((item) => item.id)
  const report = (apply: () => void) => () => {
    apply()
    onDone()
  }

  const groups: ActionBarGroup<CrmContactsRow>[] = []
  if (onBulkSectorChange && sectors.length)
    groups.push({
      id: 'sector',
      items: [
        {
          icon: <ShapesIcon aria-hidden="true" />,
          id: 'sector',
          label: labels.setSector,
          submenu: [
            {
              id: 'sector',
              items: sectors.map((sector) => ({
                id: sector.id,
                label: sector.label,
                onSelect: report(() => onBulkSectorChange(ids, sector.id)),
              })),
            },
          ],
        },
      ],
    })

  const archiveItems: ActionBarItem<CrmContactsRow>[] = []
  if (onBulkArchive) {
    const active = idsWhere(false)
    archiveItems.push({
      disabled: active.length === 0,
      icon: <ArchiveIcon aria-hidden="true" />,
      id: 'archive',
      label: labels.archive,
      onSelect: report(() => onBulkArchive(active)),
    })
  }
  if (onBulkUnarchive) {
    const archived = idsWhere(true)
    archiveItems.push({
      disabled: archived.length === 0,
      icon: <BoxArrowUpIcon aria-hidden="true" />,
      id: 'unarchive',
      label: labels.unarchive,
      onSelect: report(() => onBulkUnarchive(archived)),
    })
  }
  if (archiveItems.length) groups.push({ id: 'archive', items: archiveItems })

  return groups
}

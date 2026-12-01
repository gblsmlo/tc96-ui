import { ArchiveIcon, BoxArrowUpIcon } from '@phosphor-icons/react'
import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import type {
  ActionBarGroup,
  ActionBarItem,
} from '@tc96/ui/patterns/action-bar/components/action-bar'
import type { LegalStageOption } from './contexts/definition'
import type {
  LegalLabels,
  LegalOption,
  LegalPerson,
  LegalRecordBase,
} from './types'

export interface LegalSelectionActionsOptions<TRecord extends LegalRecordBase> {
  labels: LegalLabels
  isArchived?: (record: TRecord) => boolean
  onBulkArchive?: (recordIds: string[]) => void
  onBulkOwnerChange?: (recordIds: string[], ownerId: string) => void
  onBulkStageChange?: (recordIds: string[], stageId: string) => void
  onBulkTagAdd?: (recordIds: string[], tagId: string) => void
  onBulkUnarchive?: (recordIds: string[]) => void
  onDone: () => void
  ownerLabel: string
  owners: readonly LegalPerson[]
  selectedRows: readonly TRecord[]
  stageLabel: string | null
  stages: readonly LegalStageOption[]
  tags: readonly LegalOption[]
}

export function createLegalSelectionActions<TRecord extends LegalRecordBase>({
  isArchived,
  labels,
  onBulkArchive,
  onBulkOwnerChange,
  onBulkStageChange,
  onBulkTagAdd,
  onBulkUnarchive,
  onDone,
  ownerLabel,
  owners,
  selectedRows,
  stageLabel,
  stages,
  tags,
}: LegalSelectionActionsOptions<TRecord>): ActionBarGroup<TRecord>[] {
  const ids = selectedRows.map((item) => item.id)
  const archivedIds = selectedRows
    .filter((item) => isArchived?.(item) && !item.readOnly)
    .map((item) => item.id)
  const activeIds = selectedRows
    .filter((item) => !isArchived?.(item))
    .map((item) => item.id)
  const choices = (
    options: readonly { id: string; label: string }[],
    apply: (recordIds: string[], value: string) => void,
  ): ActionBarItem<TRecord>[] =>
    options.map((option) => ({
      id: option.id,
      label: option.label,
      onSelect: () => {
        apply(ids, option.id)
        onDone()
      },
    }))

  const items: ActionBarItem<TRecord>[] = []
  if (onBulkStageChange && stageLabel && stages.length)
    items.push({
      icon: <propertyIcons.phase aria-hidden="true" />,
      id: 'stage',
      label: stageLabel,
      submenu: [{ id: 'stage', items: choices(stages, onBulkStageChange) }],
    })
  if (onBulkOwnerChange && owners.length)
    items.push({
      icon: <propertyIcons.person aria-hidden="true" />,
      id: 'owner',
      label: ownerLabel,
      submenu: [{ id: 'owner', items: choices(owners, onBulkOwnerChange) }],
    })
  if (onBulkTagAdd && tags.length)
    items.push({
      icon: <propertyIcons.tags aria-hidden="true" />,
      id: 'tags',
      label: labels.tags,
      submenu: [{ id: 'tags', items: choices(tags, onBulkTagAdd) }],
    })

  return [
    ...(items.length ? [{ id: 'bulk', items }] : []),
    ...(onBulkUnarchive && archivedIds.length
      ? [
          {
            id: 'unarchive',
            items: [
              {
                icon: <BoxArrowUpIcon aria-hidden="true" />,
                id: 'unarchive',
                label: labels.unarchive,
                onSelect: () => {
                  onBulkUnarchive(archivedIds)
                  onDone()
                },
              },
            ],
          },
        ]
      : []),
    ...(onBulkArchive && activeIds.length
      ? [
          {
            id: 'archive',
            items: [
              {
                icon: <ArchiveIcon aria-hidden="true" />,
                id: 'archive',
                label: labels.archive,
                onSelect: () => {
                  onBulkArchive(activeIds)
                  onDone()
                },
                variant: 'destructive' as const,
              },
            ],
          },
        ]
      : []),
  ]
}

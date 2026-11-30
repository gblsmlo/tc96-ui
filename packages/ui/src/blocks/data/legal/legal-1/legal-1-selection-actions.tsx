import {
  ArchiveIcon,
  BoxArrowUpIcon,
  SignpostIcon,
  TagIcon,
  UserIcon,
} from '@phosphor-icons/react'
import type {
  ActionBarGroup,
  ActionBarItem,
} from '@tc96/ui/patterns/action-bar/components/action-bar'
import type { Legal1StageOption } from './contexts/definition'
import type {
  Legal1Labels,
  Legal1Option,
  Legal1Person,
  Legal1RecordBase,
} from './types'

export interface Legal1SelectionActionsOptions<
  TRecord extends Legal1RecordBase,
> {
  labels: Legal1Labels
  isArchived?: (record: TRecord) => boolean
  onBulkArchive?: (recordIds: string[]) => void
  onBulkOwnerChange?: (recordIds: string[], ownerId: string) => void
  onBulkStageChange?: (recordIds: string[], stageId: string) => void
  onBulkTagAdd?: (recordIds: string[], tagId: string) => void
  onBulkUnarchive?: (recordIds: string[]) => void
  onDone: () => void
  ownerLabel: string
  owners: readonly Legal1Person[]
  selectedRows: readonly TRecord[]
  stageLabel: string | null
  stages: readonly Legal1StageOption[]
  tags: readonly Legal1Option[]
}

export function createLegal1SelectionActions<TRecord extends Legal1RecordBase>({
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
}: Legal1SelectionActionsOptions<TRecord>): ActionBarGroup<TRecord>[] {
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
      icon: <SignpostIcon aria-hidden="true" />,
      id: 'stage',
      label: stageLabel,
      submenu: [{ id: 'stage', items: choices(stages, onBulkStageChange) }],
    })
  if (onBulkOwnerChange && owners.length)
    items.push({
      icon: <UserIcon aria-hidden="true" />,
      id: 'owner',
      label: ownerLabel,
      submenu: [{ id: 'owner', items: choices(owners, onBulkOwnerChange) }],
    })
  if (onBulkTagAdd && tags.length)
    items.push({
      icon: <TagIcon aria-hidden="true" />,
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

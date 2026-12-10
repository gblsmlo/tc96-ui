import {
  DownloadSimpleIcon,
  PencilSimpleIcon,
  PushPinIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import type {
  ActionBarGroup,
  ActionBarItem,
} from '@tc96/ui/patterns/action-bar/components/action-bar'
import type { DocumentsLabels, DocumentsRecord } from './types'

export interface DocumentsSelectionActionsOptions {
  labels: DocumentsLabels
  onBulkDelete?: (recordIds: string[]) => void
  onBulkDownload?: (recordIds: string[]) => void
  onBulkPinnedChange?: (recordIds: string[], pinned: boolean) => void
  onDone: () => void
  onRename?: (recordId: string) => void
  selectedRows: readonly DocumentsRecord[]
}

export function createDocumentsSelectionActions({
  labels,
  onBulkDelete,
  onBulkDownload,
  onBulkPinnedChange,
  onDone,
  onRename,
  selectedRows,
}: DocumentsSelectionActionsOptions): ActionBarGroup<DocumentsRecord>[] {
  const fileIds = selectedRows
    .filter((item) => item.kind === 'file')
    .map((item) => item.id)
  const unpinnedIds = selectedRows
    .filter((item) => !item.pinned)
    .map((item) => item.id)
  const deletableIds = selectedRows
    .filter((item) => item.canDelete !== false)
    .map((item) => item.id)
  const apply =
    (report: () => void): ActionBarItem<DocumentsRecord>['onSelect'] =>
    () => {
      onDone()
      report()
    }

  const items: ActionBarItem<DocumentsRecord>[] = []
  const [only] = selectedRows
  if (onRename && only && selectedRows.length === 1)
    items.push({
      disabled: only.canEdit === false,
      icon: <PencilSimpleIcon aria-hidden="true" />,
      id: 'rename',
      label: labels.rename,
      onSelect: apply(() => onRename(only.id)),
    })
  if (onBulkDownload)
    items.push({
      disabled: fileIds.length === 0,
      icon: <DownloadSimpleIcon aria-hidden="true" />,
      id: 'download',
      label: labels.download,
      onSelect: apply(() => onBulkDownload(fileIds)),
    })
  if (onBulkPinnedChange)
    items.push({
      disabled: unpinnedIds.length === 0,
      icon: <PushPinIcon aria-hidden="true" />,
      id: 'pin',
      label: labels.pin,
      onSelect: apply(() => onBulkPinnedChange(unpinnedIds, true)),
    })
  if (onBulkDelete)
    items.push({
      disabled: deletableIds.length === 0,
      icon: <TrashIcon aria-hidden="true" />,
      id: 'delete',
      label: labels.delete,
      onSelect: apply(() => onBulkDelete(deletableIds)),
      variant: 'destructive',
    })

  return items.length ? [{ id: 'bulk', items }] : []
}

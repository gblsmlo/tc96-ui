import type {
  RecordPreviewMoreAction,
  RecordPreviewProps,
  RecordPreviewStatusLabels,
} from '@tc96/patterns'

export const recordPreviewControls = {
  include: ['status'] satisfies (keyof RecordPreviewProps)[],
}

export const taskActions: readonly RecordPreviewMoreAction[] = [
  { id: 'duplicate', label: 'Duplicate' },
  { disabled: true, id: 'archive', label: 'Archive' },
  { id: 'delete', label: 'Delete', variant: 'destructive' },
]

export const taskStatusLabels: RecordPreviewStatusLabels = {
  errorDescription: 'Close the details and try again.',
  errorTitle: 'The task could not be loaded',
  notFoundDescription: 'It may have been deleted or moved to another page.',
  notFoundTitle: 'Task not found',
  retry: 'Try again',
}

export const recordPreviewDocs = {
  docs: { story: { height: '640px', inline: false } },
}

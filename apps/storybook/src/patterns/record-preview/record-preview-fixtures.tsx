import { RecordGroup, RecordGroupRow, RecordPreviewBody } from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'

export const DetailsAndRecord = () => (
  <RecordPreviewBody>
    <RecordGroup title="Details" variant="card">
      <RecordGroupRow label="Type">Feature</RecordGroupRow>
      <RecordGroupRow label="Due date">Dec 18, 2026</RecordGroupRow>
    </RecordGroup>
    <RecordGroup title="Record" variant="card">
      <RecordGroupRow label="ID">TASK-42</RecordGroupRow>
      <RecordGroupRow label="Created">Dec 1, 2026</RecordGroupRow>
    </RecordGroup>
  </RecordPreviewBody>
)

export const recordPreviewArgs = {
  children: <DetailsAndRecord />,
  closeLabel: 'Close preview',
  description: 'Sprint 12',
  expand: { label: 'Open as page', onClick: () => undefined },
  footer: <Button variant="outline">Restore</Button>,
  more: {
    actions: [
      { id: 'duplicate', label: 'Duplicate' },
      { disabled: true, id: 'archive', label: 'Archive' },
      { id: 'delete', label: 'Delete', variant: 'destructive' as const },
    ],
    label: 'More actions',
    onAction: () => undefined,
  },
  onOpenChange: () => undefined,
  open: true,
  statusLabels: {
    errorDescription: 'Close the details and try again.',
    errorTitle: 'The task could not be loaded',
    notFoundDescription: 'It may have been deleted or moved to another page.',
    notFoundTitle: 'Task not found',
    retry: 'Try again',
  },
  title: 'Implement onboarding',
}

export const recordPreviewDocs = {
  docs: { story: { height: '640px', inline: false } },
}

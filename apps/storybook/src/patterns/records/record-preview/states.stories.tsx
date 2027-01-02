import {
  RecordGroup,
  RecordGroupRow,
  RecordPreview,
  RecordPreviewBody,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  recordPreviewControls,
  recordPreviewDocs,
  taskActions,
  taskStatusLabels,
} from './record-preview-fixtures.tsx'

const meta = preview.meta({
  args: {
    children: (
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
    ),
    closeLabel: 'Close preview',
    description: 'Sprint 12',
    expand: { label: 'Open as page', onClick: fn() },
    footer: <Button variant="outline">Restore</Button>,
    more: {
      actions: taskActions,
      label: 'More actions',
      onAction: fn(),
    },
    onOpenChange: fn(),
    open: true,
    statusLabels: taskStatusLabels,
    title: 'Implement onboarding',
  },
  component: RecordPreview,
  parameters: { ...recordPreviewDocs, controls: recordPreviewControls },
  render: function Render({ onOpenChange, ...args }) {
    const [open, setOpen] = useState(args.open)
    return (
      <RecordPreview
        {...args}
        onOpenChange={(next) => {
          setOpen(next)
          onOpenChange(next)
        }}
        open={open}
      />
    )
  },
  tags: ['!autodocs'],
  title: 'Patterns/RecordPreview/States',
})

/** The record did not load; the user can try again or close. */
export const Failed = meta.story({
  args: { onRetry: fn(), status: 'error' },
})

/** The record no longer exists; the user can only close. */
export const NotFound = meta.story({ args: { status: 'not-found' } })

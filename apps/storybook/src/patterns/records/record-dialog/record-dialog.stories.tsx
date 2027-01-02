import {
  RecordDialog,
  RecordDialogBarShell,
  RecordDialogCreateMore,
  RecordDialogForm,
  RecordDialogHeadline,
  RecordDialogInlineShell,
  RecordDialogRowShell,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  documentSchema,
  recordDialogFormControls,
  recordDialogParameters,
} from './record-dialog-fixtures.tsx'

const meta = preview.meta({
  args: {
    onCreate: fn(
      () => new Promise<void>((resolve) => setTimeout(resolve, 1000)),
    ),
    onOpenChange: fn(),
    open: true,
    schema: documentSchema,
    titleAncestor: 'Documents',
  },
  component: RecordDialogForm,
  parameters: { ...recordDialogParameters, controls: recordDialogFormControls },
  render: function Render({ onOpenChange, ...args }) {
    const [open, setOpen] = useState(args.open)
    return (
      <>
        <Button onClick={() => setOpen(true)} variant="outline">
          New document
        </Button>
        <RecordDialogForm
          {...args}
          onOpenChange={(next) => {
            setOpen(next)
            onOpenChange(next)
          }}
          open={open}
        />
      </>
    )
  },
  subcomponents: {
    RecordDialog,
    RecordDialogBarShell,
    RecordDialogCreateMore,
    RecordDialogHeadline,
    RecordDialogInlineShell,
    RecordDialogRowShell,
  },
  tags: ['autodocs'],
  title: 'Patterns/RecordDialog',
})

export const Default = meta.story()

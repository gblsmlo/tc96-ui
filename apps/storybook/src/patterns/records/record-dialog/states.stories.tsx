import {
  RecordDialog,
  RecordDialogHeadline,
  RecordDialogInlineShell,
  TextProperty,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  recordDialogControls,
  recordDialogParameters,
} from './record-dialog-fixtures.tsx'

const meta = preview.meta({
  args: {
    cancelLabel: 'Cancel',
    onOpenChange: fn(),
    onSubmit: fn(() => true),
    open: true,
    stretchBody: true,
    submitLabel: 'Create document',
    title: 'New document',
    titleAncestor: 'Documents',
  },
  component: RecordDialog,
  parameters: { ...recordDialogParameters, controls: recordDialogControls },
  render: function Render({ onOpenChange, ...args }) {
    const [open, setOpen] = useState(args.open)
    const [title, setTitle] = useState('Lease agreement')
    const [reference, setReference] = useState<string | null>('LA-2041')
    return (
      <>
        <Button onClick={() => setOpen(true)} variant="outline">
          New document
        </Button>
        <RecordDialog
          {...args}
          onOpenChange={(next) => {
            setOpen(next)
            onOpenChange(next)
          }}
          open={open}
        >
          <RecordDialogInlineShell
            headline={
              <RecordDialogHeadline
                descriptionLabel="Description"
                descriptionPlaceholder="Add a description"
                onTitleChange={setTitle}
                title={title}
                titleLabel="Title"
              />
            }
          >
            <TextProperty
              ariaLabel="Reference"
              editing="inline"
              onCommit={setReference}
              value={reference}
            />
          </RecordDialogInlineShell>
        </RecordDialog>
      </>
    )
  },
  tags: ['!autodocs'],
  title: 'Patterns/RecordDialog/States',
})

/** The save failed: the values stay and the user can try again. */
export const Failed = meta.story({
  args: { errorMessage: 'Could not create the document.' },
})

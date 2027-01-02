import { RecordDialogForm } from '@tc96/patterns'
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
  tags: ['!autodocs'],
  title: 'Patterns/RecordDialog/Sizes',
})

export const Small = meta.story({ args: { size: 'small' } })

export const Large = meta.story({ args: { size: 'large' } })

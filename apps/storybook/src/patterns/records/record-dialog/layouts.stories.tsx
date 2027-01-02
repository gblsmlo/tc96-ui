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
  title: 'Patterns/RecordDialog/Layouts',
})

/** For properties the reader needs to see named, one per line. */
export const List = meta.story({ args: { layout: 'row' } })

/** For a dialog whose body is the main content, with the values over it. */
export const PropertiesOnTop = meta.story({ args: { layout: 'bar' } })

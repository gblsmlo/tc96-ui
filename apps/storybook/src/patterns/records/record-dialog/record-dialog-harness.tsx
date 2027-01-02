import {
  RecordDialog,
  RecordDialogForm,
  type RecordDialogFormProps,
  RecordDialogHeadline,
  RecordDialogInlineShell,
  type RecordDialogProps,
  TextProperty,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'
import { documentSchema } from './record-dialog-fixtures.tsx'

export const recordDialogArgs = {
  onCreate: () => new Promise<void>((resolve) => setTimeout(resolve, 1000)),
  schema: documentSchema,
  titleAncestor: 'Documents',
} as const

export type DocumentDialogArgs = Omit<
  RecordDialogFormProps,
  'onOpenChange' | 'open'
> & {
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

export function DocumentDialog({
  defaultOpen = true,
  onOpenChange,
  ...props
}: Readonly<DocumentDialogArgs>) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        New document
      </Button>
      <RecordDialogForm
        {...props}
        onOpenChange={(next) => {
          setOpen(next)
          onOpenChange?.(next)
        }}
        open={open}
      />
    </>
  )
}

export function ComposedDocumentDialog(
  props: Readonly<
    Pick<RecordDialogProps, 'bodyWidth' | 'errorMessage' | 'size'>
  >,
) {
  const [open, setOpen] = useState(true)
  const [title, setTitle] = useState('Lease agreement')
  const [reference, setReference] = useState<string | null>('LA-2041')

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        New document
      </Button>
      <RecordDialog
        {...props}
        cancelLabel="Cancel"
        onOpenChange={setOpen}
        onSubmit={() => true}
        open={open}
        stretchBody
        submitLabel="Create document"
        title="New document"
        titleAncestor="Documents"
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
}

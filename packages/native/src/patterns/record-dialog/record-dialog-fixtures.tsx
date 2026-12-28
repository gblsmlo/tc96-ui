import { useState } from 'react'
import { Button } from '../../components/button'
import { Field, FieldLabel } from '../../components/field'
import { Input } from '../../components/input'
import { SelectProperty } from '../select-property'
import { RecordGroupRow } from '../record-group'
import {
  RecordDialog,
  RecordDialogCreateMore,
  RecordDialogHeadline,
  type RecordDialogProps,
} from './record-dialog'

export const recordDialogArgs = {
  cancelLabel: 'Cancel',
  onOpenChange: () => {},
  onSubmit: () => true,
  open: false,
  submitLabel: 'Save',
  submittingLabel: 'Saving',
  title: 'New task',
}

/** Answers after a second, as a server does. */
export const slowly = (accepted: boolean) => () =>
  new Promise<boolean>((resolve) => {
    setTimeout(() => resolve(accepted), 1000)
  })

export const TaskDialog = ({
  keepOpenOnSuccess = false,
  onOpenChange,
  onSubmit,
  open: initial,
  ...props
}: RecordDialogProps) => {
  const [open, setOpen] = useState(initial)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [createMore, setCreateMore] = useState(keepOpenOnSuccess)
  const [status, setStatus] = useState<string | null>('todo')

  return (
    <>
      <Button onPress={() => setOpen(true)}>New task</Button>
      <RecordDialog
        {...props}
        keepOpenOnSuccess={createMore}
        onOpenChange={(next) => {
          setOpen(next)
          onOpenChange(next)
        }}
        onSubmit={async () => {
          const accepted = await onSubmit()
          if (accepted) setTitle('')
          return accepted
        }}
        open={open}
        submitDisabled={title.trim() === ''}
      >
        <RecordDialogHeadline
          description={description}
          descriptionLabel="Description"
          descriptionPlaceholder="Add a description"
          onDescriptionChange={setDescription}
          onTitleChange={setTitle}
          title={title}
          titleLabel="Title"
          titlePlaceholder="Name of the task"
        />
        <RecordGroupRow label="Status">
          <SelectProperty
            ariaLabel="Status"
            onValueChange={setStatus}
            options={[
              { label: 'To do', value: 'todo' },
              { label: 'Done', value: 'done' },
            ]}
            value={status}
          />
        </RecordGroupRow>
        {['Owner', 'Link', 'Place', 'Budget', 'Notes'].map((label) => (
          <Field key={label}>
            <FieldLabel>{label}</FieldLabel>
            <Input />
          </Field>
        ))}
        <RecordDialogCreateMore
          checked={createMore}
          label="Create another"
          onCheckedChange={setCreateMore}
        />
      </RecordDialog>
    </>
  )
}

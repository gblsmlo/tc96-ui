import type {
  RecordDialogFormProps,
  RecordDialogValue,
} from '@tc96/patterns/record-dialog/core'
import type { RichTextValue } from '@tc96/patterns/rich-text-editor/rich-text-editor'
import type { NoteRecordDialogSchema } from './note-schema-ui'

export type RecordDialogNoteFormValues =
  RecordDialogValue<NoteRecordDialogSchema>

export interface RecordDialogNoteValues {
  body: RichTextValue
  priority: RecordDialogNoteFormValues['priority']
  responsible: RecordDialogNoteFormValues['responsible']
  status: RecordDialogNoteFormValues['status']
  title: string
}

export interface RecordDialogNote extends RecordDialogNoteValues {
  id: string
}

export interface RecordDialogNoteProps
  extends Omit<
    RecordDialogFormProps<NoteRecordDialogSchema>,
    | 'actions'
    | 'children'
    | 'defaultValues'
    | 'icons'
    | 'layout'
    | 'onCreate'
    | 'schema'
    | 'texts'
    | 'title'
    | 'variant'
  > {
  /** The note to edit; without it, the dialog creates one. */
  note?: RecordDialogNote | null
  /** Called with the note id by the copy link button, which shows only while editing and when this is passed. */
  onCopyLink?: (id: string) => void
  /** Called with the values when the user submits; the app creates or updates the note. A rejection shows its message in the dialog. */
  onSave: (values: RecordDialogNoteValues) => void | Promise<void>
}

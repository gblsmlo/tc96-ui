import type {
  RecordDialogDefinition,
  RecordDialogFormProps,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import type { RichTextValue } from '@tc96/patterns/rich-text-editor/rich-text-editor'
import type { RecordDialogEditorLabels } from './editor-labels'
import type { RecordDialogNoteLabels } from './note-labels'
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

export interface RecordDialogNoteProps extends Omit<
  RecordDialogFormProps<NoteRecordDialogSchema>,
  | 'actions'
  | 'children'
  | 'defaultValues'
  | 'icons'
  | 'layout'
  | 'onCreate'
  | 'schema'
  | 'texts'
  | 'variant'
> {
  /** The note to edit; without it, the dialog creates one. */
  note?: RecordDialogNote | null
  /** The texts of the toolbar and of the menus of the editor. */
  editorLabels?: RecordDialogEditorLabels
  /** Overrides the texts of the body, of the copy link button and of the edit dialog. */
  labels?: Partial<RecordDialogNoteLabels>
  /** Called with the note id by the copy link button, which shows only while editing and when this is passed. */
  onCopyLink?: (id: string) => void
  /** The schema of the dialog with the app's own texts and choices, built with `extendRecordDialog(noteRecordDialogSchema, …)`; it keeps the property ids. Defaults to `noteRecordDialogSchema`. */
  schema?: RecordDialogDefinition
  /** Called with the values when the user submits; the app creates or updates the note. A rejection shows its message in the dialog. */
  onSave: (values: RecordDialogNoteValues) => void | Promise<void>
}

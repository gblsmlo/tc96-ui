import type {
  RecordDialogDefinition,
  RecordDialogFormProps,
} from '@tc96/patterns/records/record-dialog/core'
import type { RichTextValue } from '@tc96/patterns/rich-text-editor/rich-text-editor'
import type { RecordDialogDocumentLabels } from './document-labels'
import type { DocumentRecordDialogSchema } from './document-schema-ui'
import type { RecordDialogEditorLabels } from './editor-labels'

export interface RecordDialogDocumentValues {
  body: RichTextValue
  title: string
}

export interface RecordDialogDocument extends RecordDialogDocumentValues {
  id: string
}

export interface RecordDialogDocumentProps extends Omit<
  RecordDialogFormProps<DocumentRecordDialogSchema>,
  | 'actions'
  | 'bodyWidth'
  | 'children'
  | 'defaultValues'
  | 'defaultVisible'
  | 'displayLabels'
  | 'icons'
  | 'layout'
  | 'onCreate'
  | 'onVisibleChange'
  | 'options'
  | 'schema'
  | 'size'
  | 'texts'
  | 'timeZone'
  | 'variant'
> {
  /** The document to edit; without it, the dialog creates one. */
  document?: RecordDialogDocument | null
  /** The texts of the toolbar and of the menus of the editor. */
  editorLabels?: RecordDialogEditorLabels
  /** Overrides the texts of the body, of the copy link button and of the edit dialog. */
  labels?: Partial<RecordDialogDocumentLabels>
  /** Called with the document id by the copy link button, which shows only while editing and when this is passed. */
  onCopyLink?: (id: string) => void
  /** The schema of the dialog with the app's own texts and choices, built with `extendRecordDialog(documentRecordDialogSchema, …)`; it keeps the property ids. Defaults to `documentRecordDialogSchema`. */
  schema?: RecordDialogDefinition
  /** Called with the title and the body when the user submits; the app creates or updates the document. A rejection shows its message in the dialog. */
  onSave: (values: RecordDialogDocumentValues) => void | Promise<void>
}

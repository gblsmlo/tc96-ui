import type { RecordDialogFormProps } from '@tc96/patterns/record-dialog/core'
import type { RichTextValue } from '@tc96/patterns/rich-text-editor/rich-text-editor'
import type { DocumentRecordDialogSchema } from './document-schema-ui'

export interface RecordDialogDocumentValues {
  body: RichTextValue
  title: string
}

export interface RecordDialogDocument extends RecordDialogDocumentValues {
  id: string
}

export interface RecordDialogDocumentProps
  extends Omit<
    RecordDialogFormProps<DocumentRecordDialogSchema>,
    | 'actions'
    | 'bodyWidth'
    | 'children'
    | 'defaultValues'
    | 'defaultVisible'
    | 'displayLabels'
    | 'icons'
    | 'layout'
    | 'locale'
    | 'onCreate'
    | 'onVisibleChange'
    | 'options'
    | 'schema'
    | 'size'
    | 'texts'
    | 'timeZone'
    | 'title'
    | 'variant'
  > {
  /** The document to edit; without it, the dialog creates one. */
  document?: RecordDialogDocument | null
  /** Called with the document id by the copy link button, which shows only while editing and when this is passed. */
  onCopyLink?: (id: string) => void
  /** Called with the title and the body when the user submits; the app creates or updates the document. A rejection shows its message in the dialog. */
  onSave: (values: RecordDialogDocumentValues) => void | Promise<void>
}

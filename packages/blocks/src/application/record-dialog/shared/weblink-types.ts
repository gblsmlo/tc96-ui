import type {
  RecordDialogDefinition,
  RecordDialogFormProps,
} from '@tc96/patterns/record-dialog/core'
import type { RecordDialogWeblinkLabels } from './weblink-labels'
import type { WeblinkRecordDialogSchema } from './weblink-schema-ui'

export interface RecordDialogWeblinkPreview {
  description?: string | null
  faviconUrl?: string | null
  imageUrl?: string | null
  siteName?: string | null
  title?: string | null
}

export type RecordDialogWeblinkPreviewState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { preview: RecordDialogWeblinkPreview; status: 'ready' }
  | { status: 'failed' }

export interface RecordDialogWeblinkValues {
  name: string
  url: string
}

export interface RecordDialogWeblinkProps extends Omit<
  RecordDialogFormProps<WeblinkRecordDialogSchema>,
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
  /** The address the field starts with, such as a URL the user pasted on the page. */
  defaultUrl?: string
  /** Overrides the texts of the fields, of the preview and of an invalid address. */
  labels?: Partial<RecordDialogWeblinkLabels>
  /** Called with the normalized address each time the field holds a valid one, the starting address included, so the app loads its preview. */
  onUrlChange?: (url: string) => void
  /** Called with the address and the name when the user submits a valid address; the name falls back to the preview title, then the site. A rejection shows its message in the dialog. */
  onSave: (values: RecordDialogWeblinkValues) => void | Promise<void>
  /** The preview the app loaded for the current address, drawn under the field while the address is valid and the state is not `idle`. Defaults to `idle`. */
  preview?: RecordDialogWeblinkPreviewState
  /** The schema of the dialog with the app's own texts and choices, built with `extendRecordDialog(weblinkRecordDialogSchema, …)`; it keeps the property ids. Defaults to `weblinkRecordDialogSchema`. */
  schema?: RecordDialogDefinition
}

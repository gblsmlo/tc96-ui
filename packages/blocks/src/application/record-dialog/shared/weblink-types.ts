import type { RecordDialogFormProps } from '@tc96/patterns/record-dialog/core'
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

export interface RecordDialogWeblinkProps
  extends Omit<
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
  /** Called with the normalized address each time the field holds a valid one, the starting address included, so the app loads its preview. */
  onUrlChange?: (url: string) => void
  /** Called with the address and the name when the user submits a valid address; the name falls back to the preview title, then the site. A rejection shows its message in the dialog. */
  onSave: (values: RecordDialogWeblinkValues) => void | Promise<void>
  /** The preview the app loaded for the current address, drawn under the field while the address is valid and the state is not `idle`. Defaults to `idle`. */
  preview?: RecordDialogWeblinkPreviewState
}

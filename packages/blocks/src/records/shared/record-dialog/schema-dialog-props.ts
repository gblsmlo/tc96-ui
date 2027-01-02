import type {
  RecordDialogDefinition,
  RecordDialogFormProps,
} from '@tc96/patterns/records/record-dialog/core'

/** The props of a dialog drawn from its own schema: the ones of `RecordDialogForm`, with the schema optional and the body taken by the block. */
export type SchemaDialogProps<S extends RecordDialogDefinition> = Omit<
  RecordDialogFormProps<S>,
  'children' | 'layout' | 'schema' | 'today'
> & {
  /** The schema with other texts or the app's own properties, built with `extendRecordDialog` on the block's schema; defaults to the block's schema. */
  schema?: S
  /** The current calendar day, as `YYYY-MM-DD`. */
  today: string
}

import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import type { SchemaDialogProps } from '../../shared/record-dialog/schema-dialog-props'
import type { RecordDialogContacts1Schema } from './record-dialog-contacts-1-schema-ui'

export type RecordDialogContacts1Values<
  S extends RecordDialogDefinition = RecordDialogContacts1Schema,
> = RecordDialogValue<S>

export type RecordDialogContacts1Props<
  S extends RecordDialogDefinition = RecordDialogContacts1Schema,
> = Omit<SchemaDialogProps<S>, 'today'>

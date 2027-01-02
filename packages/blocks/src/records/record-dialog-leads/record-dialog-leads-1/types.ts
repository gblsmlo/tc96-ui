import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import type { SchemaDialogProps } from '../../shared/record-dialog/schema-dialog-props'
import type { RecordDialogLeads1Schema } from './record-dialog-leads-1-schema-ui'

export type RecordDialogLeads1Values<
  S extends RecordDialogDefinition = RecordDialogLeads1Schema,
> = RecordDialogValue<S>

export type RecordDialogLeads1Props<
  S extends RecordDialogDefinition = RecordDialogLeads1Schema,
> = Omit<SchemaDialogProps<S>, 'today'>

import type { RecordDialogDefinition } from '@tc96/patterns/record-dialog/core'
import type { TaskRecordDialogSchema } from '../shared/task-schema-ui'
import type {
  RecordDialogTaskProps,
  RecordDialogTaskValues,
} from '../shared/task-types'

export type RecordDialogTask2Props<
  S extends RecordDialogDefinition = TaskRecordDialogSchema,
> = RecordDialogTaskProps<S>

export type RecordDialogTask2Values<
  S extends RecordDialogDefinition = TaskRecordDialogSchema,
> = RecordDialogTaskValues<S>

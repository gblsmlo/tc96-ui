import type { RecordDialogDefinition } from '@tc96/patterns/record-dialog/core'
import type { TaskRecordDialogSchema } from '../shared/task-schema-ui'
import type {
  RecordDialogTaskProps,
  RecordDialogTaskValues,
} from '../shared/task-types'

export type RecordDialogTask1Props<
  S extends RecordDialogDefinition = TaskRecordDialogSchema,
> = RecordDialogTaskProps<S>

export type RecordDialogTask1Values<
  S extends RecordDialogDefinition = TaskRecordDialogSchema,
> = RecordDialogTaskValues<S>

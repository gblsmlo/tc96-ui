import type { RecordDialogDefinition } from '@tc96/patterns/record-dialog/core'
import type { TaskRecordDialogSchema } from '../../shared/record-dialog/task-schema-ui'
import type {
  RecordDialogTaskProps,
  RecordDialogTaskValues,
} from '../../shared/record-dialog/task-types'

export type RecordDialogTasks2Props<
  S extends RecordDialogDefinition = TaskRecordDialogSchema,
> = RecordDialogTaskProps<S>

export type RecordDialogTasks2Values<
  S extends RecordDialogDefinition = TaskRecordDialogSchema,
> = RecordDialogTaskValues<S>

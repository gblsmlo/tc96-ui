import type {
  RecordDialogFormProps,
  RecordDialogValue,
} from '@tc96/patterns/record-dialog/core'
import type { TasksRecordDialogSchema } from './task-schema-ui'

export type RecordDialogTaskProps = Omit<
  RecordDialogFormProps<TasksRecordDialogSchema>,
  'icons' | 'layout' | 'schema' | 'variant'
>

export type RecordDialogTaskValues = RecordDialogValue<TasksRecordDialogSchema>

import type {
  RecordDialogFormProps,
  RecordDialogValue,
} from '@tc96/patterns/record-dialog/core'
import type { TaskRecordDialogSchema } from './task-schema-ui'

export type RecordDialogTaskProps = Omit<
  RecordDialogFormProps<TaskRecordDialogSchema>,
  'icons' | 'layout' | 'schema' | 'variant'
>

export type RecordDialogTaskValues = RecordDialogValue<TaskRecordDialogSchema>

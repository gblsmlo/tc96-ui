import type {
  RecordDialogFormProps,
  RecordDialogValue,
} from '@tc96/patterns/record-dialog/core'
import type { TasksRecordDialogSchema } from './schema-ui'

export type RecordDialogTask1Props = Omit<
  RecordDialogFormProps<TasksRecordDialogSchema>,
  'icons' | 'layout' | 'schema' | 'variant'
>

export type RecordDialogTask1Values = RecordDialogValue<TasksRecordDialogSchema>

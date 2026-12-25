'use client'

import { RecordDialogForm } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-form'
import type { RecordDialogDefinition } from '@tc96/patterns/record-dialog/core'
import { visibilityIcons } from '@tc96/primitives/lib/vocabulary'
import { resolveRecordDialogTaskDisplayLabels } from '../../shared/record-dialog/task-labels'
import {
  type TaskRecordDialogSchema,
  taskRecordDialogSchema,
} from '../../shared/record-dialog/task-schema-ui'
import type { RecordDialogTasks2Props } from './types'

/** The create dialog of a task with its properties side by side under the headline: `RecordDialogForm` in its inline layout, drawn from `taskRecordDialogSchema` (`shared/task-schema-ui.ts`), each value a `badge` with the property icon inside it. Status, Assignees and Priority show first; the menu adds Due date, Project, Tags and Visibility, and `onVisibleChange` reports the choice so the app can store it. Labels and icons come from the vocabulary; texts are English. It never saves and never fetches: `onCreate` receives the values, with the field names of a `TasksTask`. An app adds, changes or removes properties with `extendRecordDialog(taskRecordDialogSchema, …)` and passes the result to `schema`, never by editing the copy; `onCreate` then receives the values of that schema. */
export function RecordDialogTasks2<
  S extends RecordDialogDefinition = TaskRecordDialogSchema,
>({
  displayLabels,
  locale = 'en-US',
  schema,
  titleAncestor = 'Tasks',
  ...props
}: Readonly<RecordDialogTasks2Props<S>>) {
  return (
    <RecordDialogForm
      {...props}
      displayLabels={resolveRecordDialogTaskDisplayLabels(displayLabels)}
      icons={visibilityIcons}
      layout="inline"
      locale={locale}
      schema={schema ?? (taskRecordDialogSchema as unknown as S)}
      titleAncestor={titleAncestor}
      variant="badge"
    />
  )
}

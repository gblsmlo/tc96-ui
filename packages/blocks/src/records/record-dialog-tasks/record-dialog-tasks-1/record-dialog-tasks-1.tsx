'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { RecordDialogForm } from '@tc96/patterns/records/record-dialog/composition/record-dialog/record-dialog-form'
import type { RecordDialogDefinition } from '@tc96/patterns/records/record-dialog/core'
import { visibilityIcons } from '@tc96/primitives/lib/vocabulary'
import { resolveRecordDialogTaskDisplayLabels } from '../../shared/record-dialog/task-labels'
import {
  type TaskRecordDialogSchema,
  taskRecordDialogSchema,
} from '../../shared/record-dialog/task-schema-ui'
import type { RecordDialogTasks1Props } from './types'

/** The create dialog of a task with one labeled row per property: `RecordDialogForm` in its row layout, drawn from `taskRecordDialogSchema` (`shared/task-schema-ui.ts`), each value a `badge` with the property icon inside it. Status, Assignees and Priority show first; the menu adds Due date, Project, Tags and Visibility, and `onVisibleChange` reports the choice so the app can store it. Labels and icons come from the vocabulary; texts are English. It never saves and never fetches: `onCreate` receives the values, with the field names of a `TasksTask`. An app adds, changes or removes properties with `extendRecordDialog(taskRecordDialogSchema, …)` and passes the result to `schema`, never by editing the copy; `onCreate` then receives the values of that schema. */
export function RecordDialogTasks1<
  S extends RecordDialogDefinition = TaskRecordDialogSchema,
>({
  displayLabels,
  locale: localeProp,
  schema,
  titleAncestor,
  ...props
}: Readonly<RecordDialogTasks1Props<S>>) {
  const locale = useLocaleTag(localeProp)
  return (
    <RecordDialogForm
      {...props}
      displayLabels={resolveRecordDialogTaskDisplayLabels(displayLabels)}
      icons={visibilityIcons}
      layout="row"
      locale={locale}
      schema={schema ?? (taskRecordDialogSchema as unknown as S)}
      titleAncestor={titleAncestor}
      variant="plain"
    />
  )
}

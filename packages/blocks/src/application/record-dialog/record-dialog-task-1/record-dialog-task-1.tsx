'use client'

import { RecordDialogForm } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-form'
import { visibilityIcons } from '@tc96/primitives/lib/vocabulary'
import { resolveRecordDialogTaskDisplayLabels } from '../shared/task-labels'
import { tasksRecordDialogSchema } from '../shared/task-schema-ui'
import type { RecordDialogTask1Props } from './types'

/** The create dialog of a task with one labeled row per property: `RecordDialogForm` in its row layout, drawn from `tasksRecordDialogSchema` (`shared/task-schema-ui.ts`, the file to edit), each value a `badge` with the property icon inside it. Status, Responsáveis and Prioridade show first; the menu adds Prazo, Projeto, Tags and Visibilidade, and `onVisibleChange` reports the choice so the app can store it. Labels and icons come from the vocabulary; texts are pt-BR. It never saves and never fetches: `onCreate` receives the values, with the field names of a `TasksTask`. */
export function RecordDialogTask1({
  displayLabels,
  locale = 'pt-BR',
  titleAncestor = 'Tarefas',
  ...props
}: Readonly<RecordDialogTask1Props>) {
  return (
    <RecordDialogForm
      {...props}
      displayLabels={resolveRecordDialogTaskDisplayLabels(displayLabels)}
      icons={visibilityIcons}
      layout="row"
      locale={locale}
      schema={tasksRecordDialogSchema}
      titleAncestor={titleAncestor}
      variant="badge"
    />
  )
}

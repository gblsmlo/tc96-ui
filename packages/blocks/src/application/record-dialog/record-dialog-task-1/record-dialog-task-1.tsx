'use client'

import { RecordDialogForm } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-form'
import { visibilityIcons } from '@tc96/primitives/lib/vocabulary'
import { resolveRecordDialogTask1DisplayLabels } from './labels'
import { tasksRecordDialogSchema } from './schema-ui'
import type { RecordDialogTask1Props } from './types'

/** The create dialog of a task, drawn by `RecordDialogForm` from `tasksRecordDialogSchema` (`schema-ui.ts`, the file to edit) with one labeled row per property and `plain` values. Status, Responsáveis and Prioridade show first; the menu adds Prazo, Projeto, Tags and Visibilidade, and `onVisibleChange` reports the choice so the app can store it. Labels and icons come from the vocabulary; texts are pt-BR. It never saves and never fetches: `onCreate` receives the values, with the field names of a `TasksTask`. */
export function RecordDialogTask1({
  displayLabels,
  locale = 'pt-BR',
  titleAncestor = 'Tarefas',
  ...props
}: Readonly<RecordDialogTask1Props>) {
  return (
    <RecordDialogForm
      {...props}
      displayLabels={resolveRecordDialogTask1DisplayLabels(displayLabels)}
      icons={visibilityIcons}
      layout="row"
      locale={locale}
      schema={tasksRecordDialogSchema}
      titleAncestor={titleAncestor}
      variant="plain"
    />
  )
}

import type { ReactElement } from 'react'
import {
  Summary,
  type SummaryDefinition,
  type SummarySubjectProps,
} from '../../shared'
import { type TasksSummary1Schema, tasksSummary1Schema } from './schema-ui'

export type TasksSummary1Props<
  S extends SummaryDefinition = TasksSummary1Schema,
> = SummarySubjectProps<S>

/** Row of four numbers of the tasks of a team: due in the next days, blocked, open by owner and completed in the week. */
export function TasksSummary1<
  S extends SummaryDefinition = TasksSummary1Schema,
>({ schema, ...props }: Readonly<TasksSummary1Props<S>>): ReactElement {
  return (
    <Summary
      data-block="tasks-summary-1"
      {...props}
      schema={schema ?? (tasksSummary1Schema as unknown as S)}
    />
  )
}

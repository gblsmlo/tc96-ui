import type { ReactElement } from 'react'
import {
  Summary,
  type SummaryDefinition,
  type SummarySubjectProps,
} from '../../shared'
import {
  type ProjectsSummary1Schema,
  projectsSummary1Schema,
} from './schema-ui'

export type ProjectsSummary1Props<
  S extends SummaryDefinition = ProjectsSummary1Schema,
> = SummarySubjectProps<S>

/** Row of four numbers of a project portfolio: active projects by health, milestones of the month, hours against the plan and cost. */
export function ProjectsSummary1<
  S extends SummaryDefinition = ProjectsSummary1Schema,
>({ schema, ...props }: Readonly<ProjectsSummary1Props<S>>): ReactElement {
  return (
    <Summary
      data-block="projects-summary-1"
      {...props}
      schema={schema ?? (projectsSummary1Schema as unknown as S)}
    />
  )
}

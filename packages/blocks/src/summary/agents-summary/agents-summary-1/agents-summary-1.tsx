import type { ReactElement } from 'react'
import {
  Summary,
  type SummaryDefinition,
  type SummarySubjectProps,
} from '../../shared'
import { type AgentsSummary1Schema, agentsSummary1Schema } from './schema-ui'

export type AgentsSummary1Props<
  S extends SummaryDefinition = AgentsSummary1Schema,
> = SummarySubjectProps<S>

/** Row of four numbers of AI agents: what waits for a person, the runs of today, the success rate and the cost of the month. */
export function AgentsSummary1<
  S extends SummaryDefinition = AgentsSummary1Schema,
>({ schema, ...props }: Readonly<AgentsSummary1Props<S>>): ReactElement {
  return (
    <Summary
      data-block="agents-summary-1"
      {...props}
      schema={schema ?? (agentsSummary1Schema as unknown as S)}
    />
  )
}

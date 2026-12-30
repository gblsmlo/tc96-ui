import type { ReactElement } from 'react'
import {
  Summary,
  type SummaryDefinition,
  type SummarySubjectProps,
} from '../../shared'
import { type CrmSummary1Schema, crmSummary1Schema } from './schema-ui'

export type CrmSummary1Props<S extends SummaryDefinition = CrmSummary1Schema> =
  SummarySubjectProps<S>

/** Row of four sales numbers: leads waiting for a first contact, follow-ups of the next days, the open pipeline and what was won against the goal. */
export function CrmSummary1<S extends SummaryDefinition = CrmSummary1Schema>({
  schema,
  ...props
}: Readonly<CrmSummary1Props<S>>): ReactElement {
  return (
    <Summary
      data-block="crm-summary-1"
      {...props}
      schema={schema ?? (crmSummary1Schema as unknown as S)}
    />
  )
}

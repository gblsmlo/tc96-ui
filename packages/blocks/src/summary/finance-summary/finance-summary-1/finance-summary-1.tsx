import type { ReactElement } from 'react'
import {
  Summary,
  type SummaryDefinition,
  type SummarySubjectProps,
} from '../../shared'
import { type FinanceSummary1Schema, financeSummary1Schema } from './schema-ui'

export type FinanceSummary1Props<
  S extends SummaryDefinition = FinanceSummary1Schema,
> = SummarySubjectProps<S>

/** Row of four financial numbers: cash balance, amounts to receive, bills of the next days and the result of the month. */
export function FinanceSummary1<
  S extends SummaryDefinition = FinanceSummary1Schema,
>({ schema, ...props }: Readonly<FinanceSummary1Props<S>>): ReactElement {
  return (
    <Summary
      data-block="finance-summary-1"
      {...props}
      schema={schema ?? (financeSummary1Schema as unknown as S)}
    />
  )
}

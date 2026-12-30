import type { ReactElement } from 'react'
import {
  Summary,
  type SummaryDefinition,
  type SummarySubjectProps,
} from '../../shared'
import { type LegalSummary1Schema, legalSummary1Schema } from './schema-ui'

export type LegalSummary1Props<
  S extends SummaryDefinition = LegalSummary1Schema,
> = SummarySubjectProps<S>

/** Row of four legal numbers: deadlines of the next business days, publications to handle, hearings of the week and active cases. */
export function LegalSummary1<
  S extends SummaryDefinition = LegalSummary1Schema,
>({ schema, ...props }: Readonly<LegalSummary1Props<S>>): ReactElement {
  return (
    <Summary
      data-block="legal-summary-1"
      {...props}
      schema={schema ?? (legalSummary1Schema as unknown as S)}
    />
  )
}

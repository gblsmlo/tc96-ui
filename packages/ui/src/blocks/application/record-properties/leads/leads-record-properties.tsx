'use client'

import { RecordProperties } from '@tc96/ui/patterns/record-properties/composition/record-properties/record-properties'
import {
  recordPropertiesLabelsPtBr,
  recordPropertiesLocalePtBr,
  resolveRecordPropertiesDisplayLabelsPtBr,
} from '../shared/labels'
import type { DomainRecordPropertiesProps } from '../shared/types'
import {
  type LeadsRecordPropertiesSchema,
  leadsRecordPropertiesSchema,
} from './schema-ui'

export type LeadsRecordPropertiesProps =
  DomainRecordPropertiesProps<LeadsRecordPropertiesSchema>

/** The properties of a lead record, from `leadsRecordPropertiesSchema` (`schema-ui.ts`, the file to edit), as `plain` values on `RecordProperties`. Texts and dates are pt-BR by default; `labels`, `displayLabels` and `locale` override them; status and priority options, where the schema has them, take their labels and appearance from the vocabulary. */
export function LeadsRecordProperties({
  displayLabels,
  labels,
  locale = recordPropertiesLocalePtBr,
  ...props
}: Readonly<LeadsRecordPropertiesProps>) {
  return (
    <RecordProperties
      {...props}
      displayLabels={resolveRecordPropertiesDisplayLabelsPtBr(displayLabels)}
      labels={{ ...recordPropertiesLabelsPtBr, ...labels }}
      locale={locale}
      schema={leadsRecordPropertiesSchema}
      variant="plain"
    />
  )
}

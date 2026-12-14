'use client'

import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import {
  recordPropertiesLabelsPtBr,
  recordPropertiesLocalePtBr,
  resolveRecordPropertiesDisplayLabelsPtBr,
} from '../shared/labels'
import type { DomainRecordPropertiesProps } from '../shared/types'
import {
  type CalendarRecordPropertiesSchema,
  calendarRecordPropertiesSchema,
} from './schema-ui'

export type CalendarRecordPropertiesProps =
  DomainRecordPropertiesProps<CalendarRecordPropertiesSchema>

/** The properties of a calendar record, from `calendarRecordPropertiesSchema` (`schema-ui.ts`, the file to edit), as `plain` values on `RecordProperties`. Texts and dates are pt-BR by default; `labels`, `displayLabels` and `locale` override them; status and priority options, where the schema has them, take their labels and appearance from the vocabulary. */
export function CalendarRecordProperties({
  displayLabels,
  labels,
  locale = recordPropertiesLocalePtBr,
  ...props
}: Readonly<CalendarRecordPropertiesProps>) {
  return (
    <RecordProperties
      {...props}
      displayLabels={resolveRecordPropertiesDisplayLabelsPtBr(displayLabels)}
      labels={{ ...recordPropertiesLabelsPtBr, ...labels }}
      locale={locale}
      schema={calendarRecordPropertiesSchema}
      variant="plain"
    />
  )
}

'use client'

import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import {
  recordPropertiesLabelsPtBr,
  defaultRecordPropertiesLocale,
  resolveRecordPropertiesDisplayLabelsPtBr,
} from '../../shared/labels'
import type { DomainRecordPropertiesProps } from '../../shared/types'
import {
  type RecordPropertiesContacts1Schema,
  recordPropertiesContacts1Schema,
} from './schema-ui'

export type RecordPropertiesContacts1Props =
  DomainRecordPropertiesProps<RecordPropertiesContacts1Schema>

/** The properties of a contact record, from `recordPropertiesContacts1Schema` (`schema-ui.ts`, the file to edit), as `plain` values on `RecordProperties`. Texts and dates are pt-BR by default; `labels`, `displayLabels` and `locale` override them; status and priority options, where the schema has them, take their labels and appearance from the vocabulary. */
export function RecordPropertiesContacts1({
  displayLabels,
  labels,
  locale = defaultRecordPropertiesLocale,
  ...props
}: Readonly<RecordPropertiesContacts1Props>) {
  return (
    <RecordProperties
      {...props}
      displayLabels={resolveRecordPropertiesDisplayLabelsPtBr(displayLabels)}
      labels={{ ...recordPropertiesLabelsPtBr, ...labels }}
      locale={locale}
      schema={recordPropertiesContacts1Schema}
      variant="plain"
    />
  )
}

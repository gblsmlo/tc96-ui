'use client'

import { RecordProperties } from '@tc96/ui/patterns/record-properties/composition/record-properties/record-properties'
import {
  recordPropertiesLabelsPtBr,
  recordPropertiesLocalePtBr,
  resolveRecordPropertiesDisplayLabelsPtBr,
} from '../shared/labels'
import type { DomainRecordPropertiesProps } from '../shared/types'
import {
  type ContactsRecordPropertiesSchema,
  contactsRecordPropertiesSchema,
} from './schema-ui'

export type ContactsRecordPropertiesProps =
  DomainRecordPropertiesProps<ContactsRecordPropertiesSchema>

/** The properties of a contact record, from `contactsRecordPropertiesSchema` (`schema-ui.ts`, the file to edit), as `plain` values on `RecordProperties`. Texts and dates are pt-BR by default; `labels`, `displayLabels` and `locale` override them; status and priority options, where the schema has them, take their labels and appearance from the vocabulary. */
export function ContactsRecordProperties({
  displayLabels,
  labels,
  locale = recordPropertiesLocalePtBr,
  ...props
}: Readonly<ContactsRecordPropertiesProps>) {
  return (
    <RecordProperties
      {...props}
      displayLabels={resolveRecordPropertiesDisplayLabelsPtBr(displayLabels)}
      labels={{ ...recordPropertiesLabelsPtBr, ...labels }}
      locale={locale}
      schema={contactsRecordPropertiesSchema}
      variant="plain"
    />
  )
}

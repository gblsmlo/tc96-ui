'use client'

import type { RecordPropertiesDefinition } from '@tc96/patterns/properties/core'
import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import { recordGroupIcons } from '../../shared/record-group/icons'
import {
  defaultRecordPropertiesLocale,
  recordPropertiesLabels,
  resolveRecordPropertiesDisplayLabels,
} from '../../shared/record-properties/labels'
import type { DomainRecordPropertiesProps } from '../../shared/record-properties/types'
import {
  type RecordPropertiesContacts1Schema,
  recordPropertiesContacts1Schema,
} from './schema-ui'

export type RecordPropertiesContacts1Props<
  S extends RecordPropertiesDefinition = RecordPropertiesContacts1Schema,
> = DomainRecordPropertiesProps<S>

/** The properties of a contact, as the grid at the top of its page, as `plain` values on `RecordProperties`. The properties come from `recordPropertiesContacts1Schema` (`schema-ui.ts`, the file to edit) or from `schema`. Texts and dates are English by default; `labels`, `displayLabels` and `locale` override them. */
export function RecordPropertiesContacts1<
  S extends RecordPropertiesDefinition = RecordPropertiesContacts1Schema,
>({
  displayLabels,
  icons,
  labels,
  locale = defaultRecordPropertiesLocale,
  schema,
  ...props
}: Readonly<RecordPropertiesContacts1Props<S>>) {
  return (
    <RecordProperties
      {...props}
      displayLabels={resolveRecordPropertiesDisplayLabels(displayLabels)}
      icons={{ ...recordGroupIcons, ...icons }}
      labels={{ ...recordPropertiesLabels, ...labels }}
      locale={locale}
      schema={schema ?? (recordPropertiesContacts1Schema as unknown as S)}
      variant="plain"
    />
  )
}

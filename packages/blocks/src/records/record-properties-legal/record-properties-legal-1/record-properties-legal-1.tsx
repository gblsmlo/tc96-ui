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
  type RecordPropertiesLegal1Schema,
  recordPropertiesLegal1Schema,
} from './schema-ui'

export type RecordPropertiesLegal1Props<
  S extends RecordPropertiesDefinition = RecordPropertiesLegal1Schema,
> = DomainRecordPropertiesProps<S>

/** The properties of a lawsuit, as the grid at the top of its page, as `plain` values on `RecordProperties`. The properties come from `recordPropertiesLegal1Schema` (`schema-ui.ts`, the file to edit) or from `schema`. Texts and dates are English by default; `labels`, `displayLabels` and `locale` override them. */
export function RecordPropertiesLegal1<
  S extends RecordPropertiesDefinition = RecordPropertiesLegal1Schema,
>({
  displayLabels,
  icons,
  labels,
  locale = defaultRecordPropertiesLocale,
  schema,
  ...props
}: Readonly<RecordPropertiesLegal1Props<S>>) {
  return (
    <RecordProperties
      {...props}
      displayLabels={resolveRecordPropertiesDisplayLabels(displayLabels)}
      icons={{ ...recordGroupIcons, ...icons }}
      labels={{ ...recordPropertiesLabels, ...labels }}
      locale={locale}
      schema={schema ?? (recordPropertiesLegal1Schema as unknown as S)}
      variant="plain"
    />
  )
}

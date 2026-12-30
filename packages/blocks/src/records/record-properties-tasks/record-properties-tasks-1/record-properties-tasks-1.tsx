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
  type RecordPropertiesTasks1Schema,
  recordPropertiesTasks1Schema,
} from './schema-ui'

export type RecordPropertiesTasks1Props<
  S extends RecordPropertiesDefinition = RecordPropertiesTasks1Schema,
> = DomainRecordPropertiesProps<S>

/** The properties of a task, as the grid at the top of its page, as `plain` values on `RecordProperties`. The properties come from `recordPropertiesTasks1Schema` (`schema-ui.ts`, the file to edit) or from `schema`. Texts and dates are English by default; `labels`, `displayLabels` and `locale` override them. */
export function RecordPropertiesTasks1<
  S extends RecordPropertiesDefinition = RecordPropertiesTasks1Schema,
>({
  displayLabels,
  icons,
  labels,
  locale = defaultRecordPropertiesLocale,
  schema,
  ...props
}: Readonly<RecordPropertiesTasks1Props<S>>) {
  return (
    <RecordProperties
      {...props}
      displayLabels={resolveRecordPropertiesDisplayLabels(displayLabels)}
      icons={{ ...recordGroupIcons, ...icons }}
      labels={{ ...recordPropertiesLabels, ...labels }}
      locale={locale}
      schema={schema ?? (recordPropertiesTasks1Schema as unknown as S)}
      variant="plain"
    />
  )
}

'use client'

import type { RecordPropertiesDefinition } from '@tc96/patterns/properties/core'
import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import {
  recordPropertiesLabels,
  defaultRecordPropertiesLocale,
  resolveRecordPropertiesDisplayLabels,
} from '../../shared/record-properties/labels'
import type { DomainRecordPropertiesProps } from '../../shared/record-properties/types'
import {
  type RecordPropertiesProjects1Schema,
  recordPropertiesProjects1Schema,
} from './schema-ui'

export type RecordPropertiesProjects1Props<
  S extends RecordPropertiesDefinition = RecordPropertiesProjects1Schema,
> = DomainRecordPropertiesProps<S>

/** The properties of a project record, from `recordPropertiesProjects1Schema` (`schema-ui.ts`, the file to edit), as `plain` values on `RecordProperties`. Texts and dates are English by default; `schema`, `labels`, `displayLabels` and `locale` override them; status and priority options, where the schema has them, take their labels and appearance from the vocabulary. */
export function RecordPropertiesProjects1<
  S extends RecordPropertiesDefinition = RecordPropertiesProjects1Schema,
>({
  displayLabels,
  labels,
  locale = defaultRecordPropertiesLocale,
  schema,
  ...props
}: Readonly<RecordPropertiesProjects1Props<S>>) {
  return (
    <RecordProperties
      {...props}
      displayLabels={resolveRecordPropertiesDisplayLabels(displayLabels)}
      labels={{ ...recordPropertiesLabels, ...labels }}
      locale={locale}
      schema={schema ?? (recordPropertiesProjects1Schema as unknown as S)}
      variant="plain"
    />
  )
}

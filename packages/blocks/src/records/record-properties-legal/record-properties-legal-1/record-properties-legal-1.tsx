'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import type { RecordPropertiesDefinition } from '@tc96/patterns/properties/core'
import { RecordProperties } from '@tc96/patterns/records/record-properties/composition/record-properties/record-properties'
import { recordGroupIcons } from '../../shared/record-group/icons'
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
  locale: localeProp,
  schema,
  ...props
}: Readonly<RecordPropertiesLegal1Props<S>>) {
  const locale = useLocaleTag(localeProp)
  return (
    <RecordProperties
      {...props}
      displayLabels={displayLabels}
      icons={{ ...recordGroupIcons, ...icons }}
      labels={labels}
      locale={locale}
      schema={schema ?? (recordPropertiesLegal1Schema as unknown as S)}
      variant="plain"
    />
  )
}

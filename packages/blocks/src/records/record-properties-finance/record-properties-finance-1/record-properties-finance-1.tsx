'use client'

import type { RecordPropertiesDefinition } from '@tc96/patterns/properties/core'
import { RecordProperties } from '@tc96/patterns/record-properties/composition/record-properties/record-properties'
import { recordGroupIcons } from '../../shared/record-group/icons'
import {
  fittedProperties,
  offersEntryState,
} from '../../shared/record-properties/fitted-properties'
import {
  defaultRecordPropertiesLocale,
  recordPropertiesLabels,
  resolveRecordPropertiesDisplayLabels,
} from '../../shared/record-properties/labels'
import type { DomainRecordPropertiesProps } from '../../shared/record-properties/types'
import {
  type RecordPropertiesFinance1Schema,
  recordPropertiesFinance1Schema,
} from './schema-ui'

export type RecordPropertiesFinance1Props<
  S extends RecordPropertiesDefinition = RecordPropertiesFinance1Schema,
> = DomainRecordPropertiesProps<S>

/** The properties of a finance entry, as the grid at the top of its page, as `plain` values on `RecordProperties`. The properties come from `recordPropertiesFinance1Schema` (`schema-ui.ts`, the file to edit) or from `schema`. A property with `hideEmpty` shows only when it has a value. An overdue state is shown and never offered, since the due date decides it. Texts and dates are English by default; `labels`, `displayLabels` and `locale` override them. */
export function RecordPropertiesFinance1<
  S extends RecordPropertiesDefinition = RecordPropertiesFinance1Schema,
>({
  displayLabels,
  icons,
  labels,
  locale = defaultRecordPropertiesLocale,
  schema,
  ...props
}: Readonly<RecordPropertiesFinance1Props<S>>) {
  return (
    <RecordProperties
      {...props}
      displayLabels={resolveRecordPropertiesDisplayLabels(displayLabels)}
      icons={{ ...recordGroupIcons, ...icons }}
      labels={{ ...recordPropertiesLabels, ...labels }}
      locale={locale}
      schema={fittedProperties(
        schema ?? (recordPropertiesFinance1Schema as unknown as S),
        props.value,
        { offers: offersEntryState },
      )}
      variant="plain"
    />
  )
}

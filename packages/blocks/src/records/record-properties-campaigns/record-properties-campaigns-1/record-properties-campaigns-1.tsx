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
  type RecordPropertiesCampaigns1Schema,
  recordPropertiesCampaigns1Schema,
} from './schema-ui'

export type RecordPropertiesCampaigns1Props<
  S extends RecordPropertiesDefinition = RecordPropertiesCampaigns1Schema,
> = DomainRecordPropertiesProps<S>

/** The properties of a campaign, as the grid at the top of its page, as `plain` values on `RecordProperties`. The properties come from `recordPropertiesCampaigns1Schema` (`schema-ui.ts`, the file to edit) or from `schema`. Texts and dates are English by default; `labels`, `displayLabels` and `locale` override them. */
export function RecordPropertiesCampaigns1<
  S extends RecordPropertiesDefinition = RecordPropertiesCampaigns1Schema,
>({
  displayLabels,
  icons,
  labels,
  locale = defaultRecordPropertiesLocale,
  schema,
  ...props
}: Readonly<RecordPropertiesCampaigns1Props<S>>) {
  return (
    <RecordProperties
      {...props}
      displayLabels={resolveRecordPropertiesDisplayLabels(displayLabels)}
      icons={{ ...recordGroupIcons, ...icons }}
      labels={{ ...recordPropertiesLabels, ...labels }}
      locale={locale}
      schema={schema ?? (recordPropertiesCampaigns1Schema as unknown as S)}
      variant="plain"
    />
  )
}

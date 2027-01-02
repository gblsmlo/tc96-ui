'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { RecordDialogForm } from '@tc96/patterns/records/record-dialog/composition/record-dialog/record-dialog-form'
import type { RecordDialogDefinition } from '@tc96/patterns/records/record-dialog/core'
import {
  type CampaignAdRecordDialogSchema,
  campaignAdRecordDialogSchema,
} from '../../shared/record-dialog/campaign-ad-schema-ui'
import type { RecordDialogCampaigns3Props } from './types'

/** The dialog that creates an ad: the ad set it belongs to, from `options.adSetId`, its status, the address it opens and the ID in the platform. Pass the name of the campaign in `titleAncestor`. It never saves and never fetches: `onCreate` receives the values. An app changes the properties or the texts with `extendRecordDialog` on the schema and passes the result to `schema`; the same dialog edits a record with its values in `defaultValues` and other `texts`. */
export function RecordDialogCampaigns3<
  S extends RecordDialogDefinition = CampaignAdRecordDialogSchema,
>({
  locale: localeProp,
  schema,
  titleAncestor,
  ...props
}: Readonly<RecordDialogCampaigns3Props<S>>) {
  const locale = useLocaleTag(localeProp)
  return (
    <RecordDialogForm
      variant="plain"
      {...props}
      layout="row"
      locale={locale}
      schema={(schema ?? campaignAdRecordDialogSchema) as unknown as S}
      titleAncestor={titleAncestor}
    />
  )
}

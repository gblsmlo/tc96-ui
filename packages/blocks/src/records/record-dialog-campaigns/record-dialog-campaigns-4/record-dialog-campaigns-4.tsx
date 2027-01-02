'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { RecordDialogForm } from '@tc96/patterns/records/record-dialog/composition/record-dialog/record-dialog-form'
import type { RecordDialogDefinition } from '@tc96/patterns/records/record-dialog/core'
import {
  type CampaignFormRecordDialogSchema,
  campaignFormRecordDialogSchema,
} from '../../shared/record-dialog/campaign-form-schema-ui'
import type { RecordDialogCampaigns4Props } from './types'

/** The dialog that adds a lead form to a campaign: its type (a form of the app, one on another site or the native form of the platform), its status and the ID in the platform. Pass the name of the campaign in `titleAncestor`. It never saves and never fetches: `onCreate` receives the values. An app changes the properties or the texts with `extendRecordDialog` on the schema and passes the result to `schema`; the same dialog edits a record with its values in `defaultValues` and other `texts`. */
export function RecordDialogCampaigns4<
  S extends RecordDialogDefinition = CampaignFormRecordDialogSchema,
>({
  locale: localeProp,
  schema,
  titleAncestor,
  ...props
}: Readonly<RecordDialogCampaigns4Props<S>>) {
  const locale = useLocaleTag(localeProp)
  return (
    <RecordDialogForm
      variant="plain"
      {...props}
      layout="row"
      locale={locale}
      schema={(schema ?? campaignFormRecordDialogSchema) as unknown as S}
      titleAncestor={titleAncestor}
    />
  )
}

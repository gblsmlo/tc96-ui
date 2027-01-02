'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { RecordDialogForm } from '@tc96/patterns/records/record-dialog/composition/record-dialog/record-dialog-form'
import type {
  RecordDialogDefinition,
  RecordDialogFormProps,
} from '@tc96/patterns/records/record-dialog/core'
import { defaultCampaignPeriodRecordDialogLabels } from '../../shared/record-dialog/campaign-labels'
import { withCampaignPeriod } from '../../shared/record-dialog/campaign-rules'
import {
  type CampaignAdSetRecordDialogSchema,
  campaignAdSetRecordDialogSchema,
} from '../../shared/record-dialog/campaign-ad-set-schema-ui'
import type { RecordDialogCampaigns2Props } from './types'

/** The dialog that creates an ad set of a campaign, in two steps: the status and the ID in the platform, then the period and an optional budget, in integer cents. Pass the name of the campaign in `titleAncestor`. The end cannot come before the start. It never saves and never fetches: `onCreate` receives the values. An app changes the properties or the texts with `extendRecordDialog` on the schema and passes the result to `schema`; the same dialog edits a record with its values in `defaultValues` and other `texts`. */
export function RecordDialogCampaigns2<
  S extends RecordDialogDefinition = CampaignAdSetRecordDialogSchema,
>({
  labels,
  locale: localeProp,
  schema,
  titleAncestor,
  validate,
  ...props
}: Readonly<RecordDialogCampaigns2Props<S>>) {
  const locale = useLocaleTag(localeProp)
  const { endBeforeStart } = {
    ...defaultCampaignPeriodRecordDialogLabels,
    ...labels,
  }

  return (
    <RecordDialogForm
      variant="plain"
      {...props}
      layout="row"
      locale={locale}
      schema={(schema ?? campaignAdSetRecordDialogSchema) as unknown as S}
      titleAncestor={titleAncestor}
      validate={
        withCampaignPeriod(
          endBeforeStart,
          validate,
        ) as RecordDialogFormProps<S>['validate']
      }
    />
  )
}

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
  type CampaignRecordDialogSchema,
  campaignRecordDialogSchema,
} from '../../shared/record-dialog/campaign-schema-ui'
import type { RecordDialogCampaigns1Props } from './types'

/** The dialog that creates a campaign, in three steps: the platform, the objective, the status, the code of the tracking links and the ID in the platform; the period and the budget, whose amount shows once a budget period is chosen and arrives in integer cents; and the destination, a page address or one of the forms of `options.destinationFormId`. The end cannot come before the start. It never saves and never fetches: `onCreate` receives the values. An app changes the properties or the texts with `extendRecordDialog` on the schema and passes the result to `schema`; the same dialog edits a record with its values in `defaultValues` and other `texts`. */
export function RecordDialogCampaigns1<
  S extends RecordDialogDefinition = CampaignRecordDialogSchema,
>({
  labels,
  locale: localeProp,
  schema,
  titleAncestor,
  validate,
  ...props
}: Readonly<RecordDialogCampaigns1Props<S>>) {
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
      schema={(schema ?? campaignRecordDialogSchema) as unknown as S}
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

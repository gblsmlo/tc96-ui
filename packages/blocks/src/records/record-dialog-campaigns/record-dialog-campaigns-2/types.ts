import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import type { CampaignPeriodRecordDialogLabels } from '../../shared/record-dialog/campaign-labels'
import type { CampaignAdSetRecordDialogSchema } from '../../shared/record-dialog/campaign-ad-set-schema-ui'
import type { SchemaDialogProps } from '../../shared/record-dialog/schema-dialog-props'

export type RecordDialogCampaigns2Values<
  S extends RecordDialogDefinition = CampaignAdSetRecordDialogSchema,
> = RecordDialogValue<S>

export type RecordDialogCampaigns2Props<
  S extends RecordDialogDefinition = CampaignAdSetRecordDialogSchema,
> = SchemaDialogProps<S> & {
  /** Texts outside the schema; every key has an English default. */
  labels?: Partial<CampaignPeriodRecordDialogLabels>
}

import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import type { CampaignPeriodRecordDialogLabels } from '../../shared/record-dialog/campaign-labels'
import type { CampaignRecordDialogSchema } from '../../shared/record-dialog/campaign-schema-ui'
import type { SchemaDialogProps } from '../../shared/record-dialog/schema-dialog-props'

export type RecordDialogCampaigns1Values<
  S extends RecordDialogDefinition = CampaignRecordDialogSchema,
> = RecordDialogValue<S>

export type RecordDialogCampaigns1Props<
  S extends RecordDialogDefinition = CampaignRecordDialogSchema,
> = SchemaDialogProps<S> & {
  /** Texts outside the schema; every key has an English default. */
  labels?: Partial<CampaignPeriodRecordDialogLabels>
}

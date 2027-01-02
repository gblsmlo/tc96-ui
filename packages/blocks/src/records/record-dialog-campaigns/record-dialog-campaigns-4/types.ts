import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import type { CampaignFormRecordDialogSchema } from '../../shared/record-dialog/campaign-form-schema-ui'
import type { SchemaDialogProps } from '../../shared/record-dialog/schema-dialog-props'

export type RecordDialogCampaigns4Values<
  S extends RecordDialogDefinition = CampaignFormRecordDialogSchema,
> = RecordDialogValue<S>

export type RecordDialogCampaigns4Props<
  S extends RecordDialogDefinition = CampaignFormRecordDialogSchema,
> = SchemaDialogProps<S>

import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import type { CampaignAdRecordDialogSchema } from '../../shared/record-dialog/campaign-ad-schema-ui'
import type { SchemaDialogProps } from '../../shared/record-dialog/schema-dialog-props'

export type RecordDialogCampaigns3Values<
  S extends RecordDialogDefinition = CampaignAdRecordDialogSchema,
> = RecordDialogValue<S>

export type RecordDialogCampaigns3Props<
  S extends RecordDialogDefinition = CampaignAdRecordDialogSchema,
> = SchemaDialogProps<S>

import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'
import { campaignRecordPropertiesSchema } from '../../record-properties/campaign-schema-ui'

export const campaignRecordGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: campaignRecordPropertiesSchema.properties,
  labels: { loading: 'Loading campaign' },
  title: 'Campaign',
})

export type CampaignRecordGroupSchema = typeof campaignRecordGroupSchema

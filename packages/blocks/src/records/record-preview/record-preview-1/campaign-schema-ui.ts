import { defineRecordPreview } from '@tc96/patterns/records/record-preview/core'
import {
  campaignBudgetRecordGroupSchema,
  campaignDestinationRecordGroupSchema,
  campaignDetailsRecordGroupSchema,
  campaignMetricsRecordGroupSchema,
} from '../../shared/record-group/campaign-schema-ui'
import { campaignRecordGroupSchema } from '../../shared/record-group/fields/campaign-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'

export const recordPreview1CampaignSchema = defineRecordPreview({
  display: 'groups',
  labels: { fallbackTitle: 'Campaign', loading: 'Loading campaign' },
  sections: [
    { group: campaignRecordGroupSchema, id: 'campaign', kind: 'group' },
    { group: campaignMetricsRecordGroupSchema, id: 'metrics', kind: 'group' },
    { group: campaignBudgetRecordGroupSchema, id: 'budget', kind: 'group' },
    {
      group: campaignDestinationRecordGroupSchema,
      id: 'destination',
      kind: 'group',
    },
    { group: campaignDetailsRecordGroupSchema, id: 'details', kind: 'group' },
    { group: infoRecordGroupSchema, id: 'info', kind: 'group' },
  ],
})

export type RecordPreview1CampaignSchema = typeof recordPreview1CampaignSchema

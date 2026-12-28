import { defineRecordGroup } from '@tc96/patterns/record-group/core'
import {
  campaignFieldLabels,
  campaignObjectiveOptions,
  campaignPlatformOptions,
  campaignStatusOptions,
} from '../../../../shared/record-properties/campaign-options'

export const campaignRecordGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'status',
      kind: 'select',
      label: campaignFieldLabels.status,
      options: campaignStatusOptions,
    },
    {
      id: 'platform',
      kind: 'select',
      label: campaignFieldLabels.platform,
      options: campaignPlatformOptions,
    },
    {
      id: 'objective',
      kind: 'select',
      label: campaignFieldLabels.objective,
      options: campaignObjectiveOptions,
    },
    { id: 'startAt', kind: 'date', label: campaignFieldLabels.start },
    {
      allowClear: true,
      id: 'endAt',
      kind: 'date',
      label: campaignFieldLabels.end,
      placeholder: 'No end',
    },
  ],
  labels: { loading: 'Loading campaign' },
  title: 'Campaign',
})

export type CampaignRecordGroupSchema = typeof campaignRecordGroupSchema

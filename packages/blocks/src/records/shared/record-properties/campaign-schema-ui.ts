import { defineRecordProperties } from '@tc96/patterns/properties/core'
import {
  campaignFieldLabels,
  campaignObjectiveOptions,
  campaignPlatformOptions,
  campaignStatusOptions,
} from './campaign-options'

export const campaignRecordPropertiesSchema = defineRecordProperties({
  properties: [
    {
      icon: 'status',
      id: 'status',
      kind: 'select',
      label: campaignFieldLabels.status,
      options: campaignStatusOptions,
    },
    {
      icon: 'campaign',
      id: 'platform',
      kind: 'select',
      label: campaignFieldLabels.platform,
      options: campaignPlatformOptions,
    },
    {
      icon: 'objective',
      id: 'objective',
      kind: 'select',
      label: campaignFieldLabels.objective,
      options: campaignObjectiveOptions,
    },
    {
      calendarDay: true,
      icon: 'schedule',
      id: 'startAt',
      kind: 'date',
      label: campaignFieldLabels.start,
    },
    {
      allowClear: true,
      calendarDay: true,
      icon: 'due',
      id: 'endAt',
      kind: 'date',
      label: campaignFieldLabels.end,
      placeholder: 'No end',
    },
  ],
})

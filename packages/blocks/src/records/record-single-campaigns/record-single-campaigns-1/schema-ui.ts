import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'
import {
  campaignBudgetRecordGroupSchema,
  campaignDestinationRecordGroupSchema,
  campaignDetailsRecordGroupSchema,
  campaignMetricsRecordGroupSchema,
} from '../../shared/record-group/campaign-schema-ui'
import {
  campaignFieldLabels,
  campaignObjectiveOptions,
  campaignPlatformOptions,
  campaignStatusOptions,
} from '../../shared/record-properties/campaign-options'
import {
  emailActivitySchema,
  recordInfoSchema,
} from '../../shared/record-single/schemas'

export const recordSingleCampaigns1Schemas = {
  activity: emailActivitySchema,
  groups: {
    ads: defineRecordGroup({
      add: {
        items: [
          { id: 'adSet', label: 'New ad set' },
          { id: 'ad', label: 'New ad' },
        ],
      },
      display: 'list',
      labels: {
        add: 'Add ad set or ad',
        empty: 'No ad sets yet',
        loading: 'Loading ad sets',
      },
      title: 'Ad sets',
    }),
    budget: campaignBudgetRecordGroupSchema,
    destination: campaignDestinationRecordGroupSchema,
    details: campaignDetailsRecordGroupSchema,
    forms: defineRecordGroup({
      add: {},
      display: 'list',
      icon: 'type',
      iconVariant: 'plain',
      labels: {
        add: 'New form',
        empty: 'No forms yet',
        loading: 'Loading forms',
      },
      title: 'Forms',
    }),
    metrics: campaignMetricsRecordGroupSchema,
    record: defineRecordGroup({
      ...recordInfoSchema,
      fields: [
        ...recordInfoSchema.fields,
        { id: 'createdBy', kind: 'text', label: 'Created by', readOnly: true },
      ],
    }),
  },
  properties: defineRecordProperties({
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
  }),
}

export type RecordSingleCampaigns1Schemas = typeof recordSingleCampaigns1Schemas

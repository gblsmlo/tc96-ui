import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'
import {
  campaignBudgetRecordGroupSchema,
  campaignDestinationRecordGroupSchema,
  campaignDetailsRecordGroupSchema,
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
    budget: campaignBudgetRecordGroupSchema,
    destination: campaignDestinationRecordGroupSchema,
    details: campaignDetailsRecordGroupSchema,
    record: defineRecordGroup({
      ...recordInfoSchema,
      fields: [
        ...recordInfoSchema.fields,
        { id: 'createdBy', kind: 'text', label: 'Created by', readOnly: true },
      ],
    }),
    structure: defineRecordGroup({
      actions: [
        { icon: 'edit', id: 'edit', label: 'Edit' },
        { icon: 'duplicate', id: 'duplicate', label: 'Duplicate' },
        { icon: 'activate', id: 'activate', label: 'Activate' },
        { icon: 'pause', id: 'pause', label: 'Pause' },
        { destructive: true, icon: 'archive', id: 'archive', label: 'Archive' },
      ],
      add: {
        items: [
          { id: 'adSet', label: 'New ad set' },
          { id: 'ad', label: 'New ad' },
          { id: 'form', label: 'New form' },
        ],
      },
      display: 'list',
      icon: 'ad',
      iconVariant: 'plain',
      labels: {
        add: 'Add ad set, ad or form',
        empty: 'No ad sets or forms yet',
        itemEmpty: 'No ads yet',
        loading: 'Loading structure',
      },
      title: 'Structure',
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

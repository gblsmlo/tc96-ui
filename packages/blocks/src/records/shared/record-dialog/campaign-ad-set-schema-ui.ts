import { defineRecordDialog } from '@tc96/patterns/records/record-dialog/core'
import { campaignFieldLabels } from '../record-properties/campaign-options'
import {
  campaignRecordDialogCommonTexts,
  campaignRecordDialogSteps,
} from './campaign-labels'
import {
  campaignBudgetProperties,
  campaignEndProperty,
  campaignProviderIdProperty,
  campaignStatusProperty,
} from './campaign-properties'

export const campaignAdSetRecordDialogSchema = defineRecordDialog({
  key: 'campaign-ad-set',
  headline: {
    title: { label: 'Name', placeholder: 'Ad set name', required: true },
  },
  properties: [
    campaignStatusProperty,
    campaignProviderIdProperty,
    {
      allowClear: true,
      calendarDay: true,
      id: 'startAt',
      kind: 'date',
      label: campaignFieldLabels.start,
      placeholder: 'Same as the campaign',
    },
    campaignEndProperty,
    ...campaignBudgetProperties,
  ],
  defaults: [
    'status',
    'providerId',
    'startAt',
    'endAt',
    'budgetPeriod',
    'budgetCents',
  ],
  groups: [
    {
      id: 'identity',
      label: campaignRecordDialogSteps.identity,
      properties: ['status', 'providerId'],
    },
    {
      id: 'budget',
      label: campaignRecordDialogSteps.budget,
      properties: ['startAt', 'endAt', 'budgetPeriod', 'budgetCents'],
    },
  ],
  texts: {
    titleAncestor: 'Campaigns',
    ...campaignRecordDialogCommonTexts,
    submit: 'Create ad set',
    title: 'New ad set',
    titleRequired: 'Give the ad set a name.',
  },
})

export type CampaignAdSetRecordDialogSchema =
  typeof campaignAdSetRecordDialogSchema

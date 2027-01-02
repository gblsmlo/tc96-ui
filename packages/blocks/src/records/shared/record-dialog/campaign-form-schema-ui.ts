import { defineRecordDialog } from '@tc96/patterns/records/record-dialog/core'
import { emptyValueLabels } from '@tc96/primitives/lib/vocabulary'
import {
  campaignFieldLabels,
  leadFormKindOptions,
  leadFormStatusOptions,
} from '../record-properties/campaign-options'
import { campaignRecordDialogCommonTexts } from './campaign-labels'
import {
  campaignProviderIdProperty,
  campaignStatusProperty,
} from './campaign-properties'

export const campaignFormRecordDialogSchema = defineRecordDialog({
  key: 'campaign-form',
  headline: {
    title: { label: 'Name', placeholder: 'Form name', required: true },
  },
  properties: [
    {
      id: 'kind',
      kind: 'select',
      label: campaignFieldLabels.type,
      options: leadFormKindOptions,
      placeholder: emptyValueLabels.placeholder(campaignFieldLabels.type),
      required: true,
    },
    { ...campaignStatusProperty, options: leadFormStatusOptions },
    campaignProviderIdProperty,
  ],
  defaults: ['kind', 'status', 'providerId'],
  texts: {
    titleAncestor: 'Campaigns',
    ...campaignRecordDialogCommonTexts,
    submit: 'Create form',
    title: 'New form',
    titleRequired: 'Give the form a name.',
  },
})

export type CampaignFormRecordDialogSchema =
  typeof campaignFormRecordDialogSchema

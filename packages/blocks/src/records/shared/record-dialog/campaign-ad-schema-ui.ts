import { defineRecordDialog } from '@tc96/patterns/records/record-dialog/core'
import { emptyValueLabels } from '@tc96/primitives/lib/vocabulary'
import { campaignFieldLabels } from '../record-properties/campaign-options'
import { campaignRecordDialogCommonTexts } from './campaign-labels'
import {
  campaignProviderIdProperty,
  campaignStatusProperty,
  campaignUrlPattern,
} from './campaign-properties'

export const campaignAdRecordDialogSchema = defineRecordDialog({
  key: 'campaign-ad',
  headline: {
    title: { label: 'Name', placeholder: 'Ad name', required: true },
  },
  properties: [
    {
      id: 'adSetId',
      kind: 'select',
      label: campaignFieldLabels.adSet,
      placeholder: emptyValueLabels.placeholder(campaignFieldLabels.adSet),
      required: true,
    },
    campaignStatusProperty,
    {
      id: 'destinationUrl',
      kind: 'text',
      label: campaignFieldLabels.destinationUrl,
      pattern: campaignUrlPattern,
      placeholder: 'https://',
    },
    campaignProviderIdProperty,
  ],
  defaults: ['adSetId', 'status', 'destinationUrl', 'providerId'],
  texts: {
    titleAncestor: 'Campaigns',
    ...campaignRecordDialogCommonTexts,
    submit: 'Create ad',
    title: 'New ad',
    titleRequired: 'Give the ad a name.',
  },
})

export type CampaignAdRecordDialogSchema = typeof campaignAdRecordDialogSchema

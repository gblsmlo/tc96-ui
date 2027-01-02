import { defineRecordDialog } from '@tc96/patterns/records/record-dialog/core'
import { emptyValueLabels } from '@tc96/primitives/lib/vocabulary'
import {
  campaignDestinationOptions,
  campaignFieldLabels,
  campaignObjectiveOptions,
  campaignPlatformOptions,
} from '../record-properties/campaign-options'
import {
  campaignRecordDialogCommonTexts,
  campaignRecordDialogSteps,
} from './campaign-labels'
import {
  campaignBudgetProperties,
  campaignEndProperty,
  campaignProviderIdProperty,
  campaignStatusProperty,
  campaignUrlPattern,
} from './campaign-properties'

const choose = emptyValueLabels.placeholder

export const campaignRecordDialogSchema = defineRecordDialog({
  key: 'campaign',
  headline: {
    title: {
      label: 'Name',
      placeholder: 'Campaign name',
      required: true,
    },
  },
  properties: [
    {
      id: 'platform',
      kind: 'select',
      label: campaignFieldLabels.platform,
      options: campaignPlatformOptions,
      placeholder: choose(campaignFieldLabels.platform),
      required: true,
    },
    {
      id: 'objective',
      kind: 'select',
      label: campaignFieldLabels.objective,
      options: campaignObjectiveOptions,
      placeholder: choose(campaignFieldLabels.objective),
      required: true,
    },
    campaignStatusProperty,
    {
      id: 'code',
      kind: 'text',
      label: campaignFieldLabels.code,
      pattern: '^[a-z0-9]+(-[a-z0-9]+)*$',
      placeholder: 'E.g. divorce-google-01',
      required: true,
    },
    campaignProviderIdProperty,
    {
      calendarDay: true,
      id: 'startAt',
      kind: 'date',
      label: campaignFieldLabels.start,
      placeholder: choose(campaignFieldLabels.start),
      required: true,
    },
    campaignEndProperty,
    ...campaignBudgetProperties,
    {
      id: 'destinationKind',
      kind: 'select',
      label: campaignFieldLabels.destination,
      options: campaignDestinationOptions,
      placeholder: choose(campaignFieldLabels.destination),
      required: true,
    },
    {
      id: 'destinationUrl',
      kind: 'text',
      label: campaignFieldLabels.destinationUrl,
      pattern: campaignUrlPattern,
      placeholder: 'https://',
      required: true,
      visibleWhen: { equals: 'landing_page', property: 'destinationKind' },
    },
    {
      id: 'destinationFormId',
      kind: 'select',
      label: campaignFieldLabels.form,
      placeholder: choose(campaignFieldLabels.form),
      required: true,
      visibleWhen: { equals: 'lead_form', property: 'destinationKind' },
    },
  ],
  defaults: [
    'platform',
    'objective',
    'status',
    'code',
    'providerId',
    'startAt',
    'endAt',
    'budgetPeriod',
    'budgetCents',
    'destinationKind',
    'destinationUrl',
    'destinationFormId',
  ],
  groups: [
    {
      id: 'identity',
      label: campaignRecordDialogSteps.identity,
      properties: ['platform', 'objective', 'status', 'code', 'providerId'],
    },
    {
      id: 'budget',
      label: campaignRecordDialogSteps.budget,
      properties: ['startAt', 'endAt', 'budgetPeriod', 'budgetCents'],
    },
    {
      id: 'destination',
      label: campaignRecordDialogSteps.destination,
      properties: ['destinationKind', 'destinationUrl', 'destinationFormId'],
    },
  ],
  texts: {
    titleAncestor: 'Campaigns',
    ...campaignRecordDialogCommonTexts,
    submit: 'Create campaign',
    title: 'New campaign',
    titleRequired: 'Give the campaign a name.',
  },
})

export type CampaignRecordDialogSchema = typeof campaignRecordDialogSchema

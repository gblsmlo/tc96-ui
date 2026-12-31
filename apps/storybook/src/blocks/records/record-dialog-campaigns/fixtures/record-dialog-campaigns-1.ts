import { recordDialogCampaigns1Texts } from '@tc96/locales/pt-BR/blocks/records/record-dialog-campaigns'
import { defineRecordDialog } from '@tc96/patterns'

export const campaignSchema = defineRecordDialog({
  key: 'campaign',
  headline: {
    title: { ...recordDialogCampaigns1Texts.headline.title, required: true },
  },
  properties: [
    {
      id: 'platform',
      kind: 'select',
      label: recordDialogCampaigns1Texts.properties.platform.label,
      options: [
        {
          label:
            recordDialogCampaigns1Texts.properties.platform.options.meta.label,
          value: 'meta',
        },
        {
          label:
            recordDialogCampaigns1Texts.properties.platform.options.google_ads
              .label,
          value: 'google_ads',
        },
        {
          label:
            recordDialogCampaigns1Texts.properties.platform.options.tiktok
              .label,
          value: 'tiktok',
        },
        {
          label:
            recordDialogCampaigns1Texts.properties.platform.options.other.label,
          value: 'other',
        },
      ],
      placeholder: recordDialogCampaigns1Texts.properties.platform.placeholder,
      required: true,
    },
    {
      id: 'objective',
      kind: 'select',
      label: recordDialogCampaigns1Texts.properties.objective.label,
      options: [
        {
          label:
            recordDialogCampaigns1Texts.properties.objective.options.awareness
              .label,
          value: 'awareness',
        },
        {
          label:
            recordDialogCampaigns1Texts.properties.objective.options.traffic
              .label,
          value: 'traffic',
        },
        {
          label:
            recordDialogCampaigns1Texts.properties.objective.options.engagement
              .label,
          value: 'engagement',
        },
        {
          label:
            recordDialogCampaigns1Texts.properties.objective.options.leads
              .label,
          value: 'leads',
        },
        {
          label:
            recordDialogCampaigns1Texts.properties.objective.options.sales
              .label,
          value: 'sales',
        },
        {
          label:
            recordDialogCampaigns1Texts.properties.objective.options
              .app_promotion.label,
          value: 'app_promotion',
        },
      ],
      placeholder: recordDialogCampaigns1Texts.properties.objective.placeholder,
      required: true,
    },
    {
      id: 'status',
      kind: 'select',
      label: recordDialogCampaigns1Texts.properties.status.label,
      options: [
        {
          appearance: { kind: 'status', value: 'backlog' },
          label:
            recordDialogCampaigns1Texts.properties.status.options.draft.label,
          value: 'draft',
        },
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label:
            recordDialogCampaigns1Texts.properties.status.options.active.label,
          value: 'active',
        },
        {
          appearance: { kind: 'status', value: 'todo' },
          label:
            recordDialogCampaigns1Texts.properties.status.options.paused.label,
          value: 'paused',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label:
            recordDialogCampaigns1Texts.properties.status.options.ended.label,
          value: 'ended',
        },
        {
          appearance: { kind: 'status', value: 'canceled' },
          label:
            recordDialogCampaigns1Texts.properties.status.options.archived
              .label,
          value: 'archived',
        },
      ],
      placeholder: recordDialogCampaigns1Texts.properties.status.placeholder,
      required: true,
    },
    {
      id: 'code',
      kind: 'text',
      label: recordDialogCampaigns1Texts.properties.code.label,
      pattern: '^[a-z0-9]+(-[a-z0-9]+)*$',
      placeholder: recordDialogCampaigns1Texts.properties.code.placeholder,
      required: true,
    },
    {
      id: 'providerId',
      kind: 'text',
      label: recordDialogCampaigns1Texts.properties.providerId.label,
      placeholder:
        recordDialogCampaigns1Texts.properties.providerId.placeholder,
    },
    {
      calendarDay: true,
      id: 'startAt',
      kind: 'date',
      label: recordDialogCampaigns1Texts.properties.startAt.label,
      placeholder: recordDialogCampaigns1Texts.properties.startAt.placeholder,
      required: true,
    },
    {
      allowClear: true,
      calendarDay: true,
      id: 'endAt',
      kind: 'date',
      label: recordDialogCampaigns1Texts.properties.endAt.label,
      placeholder: recordDialogCampaigns1Texts.properties.endAt.placeholder,
    },
    {
      allowEmpty: true,
      id: 'budgetPeriod',
      kind: 'select',
      label: recordDialogCampaigns1Texts.properties.budgetPeriod.label,
      options: [
        {
          label:
            recordDialogCampaigns1Texts.properties.budgetPeriod.options.daily
              .label,
          value: 'daily',
        },
        {
          label:
            recordDialogCampaigns1Texts.properties.budgetPeriod.options.lifetime
              .label,
          value: 'lifetime',
        },
      ],
      placeholder:
        recordDialogCampaigns1Texts.properties.budgetPeriod.placeholder,
    },
    {
      currency: 'BRL',
      id: 'budgetCents',
      kind: 'money',
      label: recordDialogCampaigns1Texts.properties.budgetCents.label,
      min: 1,
      required: true,
      visibleWhen: { filled: true, property: 'budgetPeriod' },
    },
    {
      id: 'destinationKind',
      kind: 'select',
      label: recordDialogCampaigns1Texts.properties.destinationKind.label,
      options: [
        {
          label:
            recordDialogCampaigns1Texts.properties.destinationKind.options
              .landing_page.label,
          value: 'landing_page',
        },
        {
          label:
            recordDialogCampaigns1Texts.properties.destinationKind.options
              .lead_form.label,
          value: 'lead_form',
        },
      ],
      placeholder:
        recordDialogCampaigns1Texts.properties.destinationKind.placeholder,
      required: true,
    },
    {
      id: 'destinationUrl',
      kind: 'text',
      label: recordDialogCampaigns1Texts.properties.destinationUrl.label,
      pattern: '^https?://\\S+$',
      placeholder:
        recordDialogCampaigns1Texts.properties.destinationUrl.placeholder,
      required: true,
      visibleWhen: { equals: 'landing_page', property: 'destinationKind' },
    },
    {
      id: 'destinationFormId',
      kind: 'select',
      label: recordDialogCampaigns1Texts.properties.destinationFormId.label,
      placeholder:
        recordDialogCampaigns1Texts.properties.destinationFormId.placeholder,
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
      label: recordDialogCampaigns1Texts.groups.identity.label,
      properties: ['platform', 'objective', 'status', 'code', 'providerId'],
    },
    {
      id: 'budget',
      label: recordDialogCampaigns1Texts.groups.budget.label,
      properties: ['startAt', 'endAt', 'budgetPeriod', 'budgetCents'],
    },
    {
      id: 'destination',
      label: recordDialogCampaigns1Texts.groups.destination.label,
      properties: ['destinationKind', 'destinationUrl', 'destinationFormId'],
    },
  ],
  texts: recordDialogCampaigns1Texts.texts,
})

import { recordDialogCampaigns2Texts } from '@tc96/locales/pt-BR/blocks/records/record-dialog-campaigns'
import { defineRecordDialog } from '@tc96/patterns'

export const adSetSchema = defineRecordDialog({
  key: 'campaign-ad-set',
  headline: {
    title: { ...recordDialogCampaigns2Texts.headline.title, required: true },
  },
  properties: [
    {
      id: 'status',
      kind: 'select',
      label: recordDialogCampaigns2Texts.properties.status.label,
      options: [
        {
          appearance: { kind: 'status', value: 'backlog' },
          label:
            recordDialogCampaigns2Texts.properties.status.options.draft.label,
          value: 'draft',
        },
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label:
            recordDialogCampaigns2Texts.properties.status.options.active.label,
          value: 'active',
        },
        {
          appearance: { kind: 'status', value: 'todo' },
          label:
            recordDialogCampaigns2Texts.properties.status.options.paused.label,
          value: 'paused',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label:
            recordDialogCampaigns2Texts.properties.status.options.ended.label,
          value: 'ended',
        },
        {
          appearance: { kind: 'status', value: 'canceled' },
          label:
            recordDialogCampaigns2Texts.properties.status.options.archived
              .label,
          value: 'archived',
        },
      ],
      placeholder: recordDialogCampaigns2Texts.properties.status.placeholder,
      required: true,
    },
    {
      id: 'providerId',
      kind: 'text',
      label: recordDialogCampaigns2Texts.properties.providerId.label,
      placeholder:
        recordDialogCampaigns2Texts.properties.providerId.placeholder,
    },
    {
      allowClear: true,
      calendarDay: true,
      id: 'startAt',
      kind: 'date',
      label: recordDialogCampaigns2Texts.properties.startAt.label,
      placeholder: recordDialogCampaigns2Texts.properties.startAt.placeholder,
    },
    {
      allowClear: true,
      calendarDay: true,
      id: 'endAt',
      kind: 'date',
      label: recordDialogCampaigns2Texts.properties.endAt.label,
      placeholder: recordDialogCampaigns2Texts.properties.endAt.placeholder,
    },
    {
      allowEmpty: true,
      id: 'budgetPeriod',
      kind: 'select',
      label: recordDialogCampaigns2Texts.properties.budgetPeriod.label,
      options: [
        {
          label:
            recordDialogCampaigns2Texts.properties.budgetPeriod.options.daily
              .label,
          value: 'daily',
        },
        {
          label:
            recordDialogCampaigns2Texts.properties.budgetPeriod.options.lifetime
              .label,
          value: 'lifetime',
        },
      ],
      placeholder:
        recordDialogCampaigns2Texts.properties.budgetPeriod.placeholder,
    },
    {
      currency: 'BRL',
      id: 'budgetCents',
      kind: 'money',
      label: recordDialogCampaigns2Texts.properties.budgetCents.label,
      min: 1,
      required: true,
      visibleWhen: { filled: true, property: 'budgetPeriod' },
    },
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
      label: recordDialogCampaigns2Texts.groups.identity.label,
      properties: ['status', 'providerId'],
    },
    {
      id: 'budget',
      label: recordDialogCampaigns2Texts.groups.budget.label,
      properties: ['startAt', 'endAt', 'budgetPeriod', 'budgetCents'],
    },
  ],
  texts: recordDialogCampaigns2Texts.texts,
})

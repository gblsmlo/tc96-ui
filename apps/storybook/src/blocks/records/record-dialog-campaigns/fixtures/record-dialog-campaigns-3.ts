import { recordDialogCampaigns3Texts } from '@tc96/locales/pt-BR/blocks/records/record-dialog-campaigns'
import { defineRecordDialog } from '@tc96/patterns'

export const adSchema = defineRecordDialog({
  key: 'campaign-ad',
  headline: {
    title: { ...recordDialogCampaigns3Texts.headline.title, required: true },
  },
  properties: [
    {
      id: 'adSetId',
      kind: 'select',
      label: recordDialogCampaigns3Texts.properties.adSetId.label,
      placeholder: recordDialogCampaigns3Texts.properties.adSetId.placeholder,
      required: true,
    },
    {
      id: 'status',
      kind: 'select',
      label: recordDialogCampaigns3Texts.properties.status.label,
      options: [
        {
          appearance: { kind: 'status', value: 'backlog' },
          label:
            recordDialogCampaigns3Texts.properties.status.options.draft.label,
          value: 'draft',
        },
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label:
            recordDialogCampaigns3Texts.properties.status.options.active.label,
          value: 'active',
        },
        {
          appearance: { kind: 'status', value: 'todo' },
          label:
            recordDialogCampaigns3Texts.properties.status.options.paused.label,
          value: 'paused',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label:
            recordDialogCampaigns3Texts.properties.status.options.ended.label,
          value: 'ended',
        },
        {
          appearance: { kind: 'status', value: 'canceled' },
          label:
            recordDialogCampaigns3Texts.properties.status.options.archived
              .label,
          value: 'archived',
        },
      ],
      placeholder: recordDialogCampaigns3Texts.properties.status.placeholder,
      required: true,
    },
    {
      id: 'destinationUrl',
      kind: 'text',
      label: recordDialogCampaigns3Texts.properties.destinationUrl.label,
      pattern: '^https?://\\S+$',
      placeholder:
        recordDialogCampaigns3Texts.properties.destinationUrl.placeholder,
    },
    {
      id: 'providerId',
      kind: 'text',
      label: recordDialogCampaigns3Texts.properties.providerId.label,
      placeholder:
        recordDialogCampaigns3Texts.properties.providerId.placeholder,
    },
  ],
  defaults: ['adSetId', 'status', 'destinationUrl', 'providerId'],
  texts: recordDialogCampaigns3Texts.texts,
})

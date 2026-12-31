import { recordDialogCampaigns4Texts } from '@tc96/locales/pt-BR/blocks/records/record-dialog-campaigns'
import { defineRecordDialog } from '@tc96/patterns'

export const leadFormSchema = defineRecordDialog({
  key: 'campaign-form',
  headline: {
    title: { ...recordDialogCampaigns4Texts.headline.title, required: true },
  },
  properties: [
    {
      id: 'kind',
      kind: 'select',
      label: recordDialogCampaigns4Texts.properties.kind.label,
      options: [
        {
          label:
            recordDialogCampaigns4Texts.properties.kind.options.own_form.label,
          value: 'own_form',
        },
        {
          label:
            recordDialogCampaigns4Texts.properties.kind.options.external_site
              .label,
          value: 'external_site',
        },
        {
          label:
            recordDialogCampaigns4Texts.properties.kind.options.native_form
              .label,
          value: 'native_form',
        },
      ],
      placeholder: recordDialogCampaigns4Texts.properties.kind.placeholder,
      required: true,
    },
    {
      id: 'status',
      kind: 'select',
      label: recordDialogCampaigns4Texts.properties.status.label,
      options: [
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label:
            recordDialogCampaigns4Texts.properties.status.options.active.label,
          value: 'active',
        },
        {
          appearance: { kind: 'status', value: 'canceled' },
          label:
            recordDialogCampaigns4Texts.properties.status.options.archived
              .label,
          value: 'archived',
        },
      ],
      placeholder: recordDialogCampaigns4Texts.properties.status.placeholder,
      required: true,
    },
    {
      id: 'providerId',
      kind: 'text',
      label: recordDialogCampaigns4Texts.properties.providerId.label,
      placeholder:
        recordDialogCampaigns4Texts.properties.providerId.placeholder,
    },
  ],
  defaults: ['kind', 'status', 'providerId'],
  texts: recordDialogCampaigns4Texts.texts,
})

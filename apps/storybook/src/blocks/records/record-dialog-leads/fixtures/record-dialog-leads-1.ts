import { recordDialogLeads1Texts } from '@tc96/locales/pt-BR/blocks/records/record-dialog-leads'
import { defineRecordDialog } from '@tc96/patterns'

export const leadSchema = defineRecordDialog({
  key: 'leads',
  headline: {
    title: { ...recordDialogLeads1Texts.headline.title, required: true },
    description: recordDialogLeads1Texts.headline.description,
  },
  properties: [
    {
      id: 'stage',
      kind: 'select',
      label: recordDialogLeads1Texts.properties.stage.label,
      options: [
        {
          label: recordDialogLeads1Texts.properties.stage.options.new.label,
          value: 'new',
        },
        {
          label:
            recordDialogLeads1Texts.properties.stage.options.contacted.label,
          value: 'contacted',
        },
        {
          label:
            recordDialogLeads1Texts.properties.stage.options.qualified.label,
          value: 'qualified',
        },
      ],
    },
    {
      id: 'source',
      kind: 'select',
      label: recordDialogLeads1Texts.properties.source.label,
      options: [
        {
          label:
            recordDialogLeads1Texts.properties.source.options.referral.label,
          value: 'referral',
        },
        {
          label:
            recordDialogLeads1Texts.properties.source.options.website.label,
          value: 'website',
        },
        {
          label: recordDialogLeads1Texts.properties.source.options.ads.label,
          value: 'ads',
        },
        {
          label: recordDialogLeads1Texts.properties.source.options.event.label,
          value: 'event',
        },
        {
          label:
            recordDialogLeads1Texts.properties.source.options.outbound.label,
          value: 'outbound',
        },
      ],
      placeholder: recordDialogLeads1Texts.properties.source.placeholder,
    },
    {
      id: 'ownerId',
      kind: 'person',
      label: recordDialogLeads1Texts.properties.ownerId.label,
      placeholder: recordDialogLeads1Texts.properties.ownerId.placeholder,
    },
    {
      id: 'nextAction',
      kind: 'select',
      label: recordDialogLeads1Texts.properties.nextAction.label,
      options: [
        {
          label:
            recordDialogLeads1Texts.properties.nextAction.options.call.label,
          value: 'call',
        },
        {
          label:
            recordDialogLeads1Texts.properties.nextAction.options.email.label,
          value: 'email',
        },
        {
          label:
            recordDialogLeads1Texts.properties.nextAction.options.meeting.label,
          value: 'meeting',
        },
        {
          label:
            recordDialogLeads1Texts.properties.nextAction.options.proposal
              .label,
          value: 'proposal',
        },
        {
          label:
            recordDialogLeads1Texts.properties.nextAction.options['follow-up']
              .label,
          value: 'follow-up',
        },
      ],
      placeholder: recordDialogLeads1Texts.properties.nextAction.placeholder,
    },
  ],
  defaults: ['stage', 'source', 'ownerId', 'nextAction'],
  createMore: true,
  texts: recordDialogLeads1Texts.texts,
})

export const leadOwners = [
  { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
  { fallback: 'BL', label: 'Bruno Lima', value: 'bruno' },
  { fallback: 'CM', label: 'Carla Mendes', value: 'carla' },
]

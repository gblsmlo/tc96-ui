import { recordDialogContacts1Texts } from '@tc96/locales/pt-BR/blocks/records/record-dialog-contacts'
import { defineRecordDialog } from '@tc96/patterns'

export const contactSchema = defineRecordDialog({
  key: 'contacts',
  headline: {
    title: { ...recordDialogContacts1Texts.headline.title, required: true },
    description: recordDialogContacts1Texts.headline.description,
  },
  properties: [
    {
      icon: 'phone',
      id: 'phones',
      kind: 'phone',
      label: recordDialogContacts1Texts.properties.phones.label,
      multiple: true,
      placeholder: recordDialogContacts1Texts.properties.phones.placeholder,
    },
    {
      icon: 'email',
      id: 'emails',
      kind: 'email',
      label: recordDialogContacts1Texts.properties.emails.label,
      multiple: true,
      placeholder: recordDialogContacts1Texts.properties.emails.placeholder,
    },
    {
      icon: 'type',
      id: 'documentType',
      kind: 'select',
      label: recordDialogContacts1Texts.properties.documentType.label,
      options: [
        {
          label:
            recordDialogContacts1Texts.properties.documentType.options.cpf
              .label,
          value: 'cpf',
        },
        {
          label:
            recordDialogContacts1Texts.properties.documentType.options.cnpj
              .label,
          value: 'cnpj',
        },
      ],
      placeholder:
        recordDialogContacts1Texts.properties.documentType.placeholder,
    },
    {
      id: 'document',
      kind: 'text',
      label: recordDialogContacts1Texts.properties.document.label,
      placeholder: recordDialogContacts1Texts.properties.document.placeholder,
    },
    {
      icon: 'status',
      id: 'stage',
      kind: 'select',
      label: recordDialogContacts1Texts.properties.stage.label,
      options: [
        {
          appearance: { kind: 'status', value: 'backlog' },
          label: recordDialogContacts1Texts.properties.stage.options.none.label,
          value: 'none',
        },
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label:
            recordDialogContacts1Texts.properties.stage.options.qualified.label,
          value: 'qualified',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label:
            recordDialogContacts1Texts.properties.stage.options.customer.label,
          value: 'customer',
        },
        {
          appearance: { kind: 'status', value: 'canceled' },
          label:
            recordDialogContacts1Texts.properties.stage.options.inactive.label,
          value: 'inactive',
        },
      ],
    },
    {
      display: 'count',
      icon: 'tags',
      id: 'tags',
      kind: 'tags',
      label: recordDialogContacts1Texts.properties.tags.label,
      options: [
        {
          label:
            recordDialogContacts1Texts.properties.tags.options['decision-maker']
              .label,
          value: 'decision-maker',
        },
        {
          label:
            recordDialogContacts1Texts.properties.tags.options.referral.label,
          value: 'referral',
        },
        {
          label: recordDialogContacts1Texts.properties.tags.options.event.label,
          value: 'event',
        },
        {
          label:
            recordDialogContacts1Texts.properties.tags.options.newsletter.label,
          value: 'newsletter',
        },
        {
          label: recordDialogContacts1Texts.properties.tags.options.vip.label,
          value: 'vip',
        },
      ],
      placeholder: recordDialogContacts1Texts.properties.tags.placeholder,
    },
    {
      icon: 'account',
      id: 'company',
      kind: 'select',
      label: recordDialogContacts1Texts.properties.company.label,
      placeholder: recordDialogContacts1Texts.properties.company.placeholder,
      searchable: true,
    },
    {
      icon: 'person',
      id: 'role',
      kind: 'select',
      label: recordDialogContacts1Texts.properties.role.label,
      placeholder: recordDialogContacts1Texts.properties.role.placeholder,
      searchable: true,
    },
  ],
  defaults: ['phones', 'emails', 'documentType', 'document'],
  createMore: true,
  texts: recordDialogContacts1Texts.texts,
})

export const contactCompanies = [
  { label: 'Padaria Estrela', value: 'padaria-estrela' },
  { label: 'Clínica Aurora', value: 'clinica-aurora' },
  { label: 'Studio Risine', value: 'studio-risine' },
]

export const contactRoles = [
  { label: 'Sócio-fundador', value: 'socio-fundador' },
  { label: 'Diretora comercial', value: 'diretora-comercial' },
  { label: 'Analista financeiro', value: 'analista-financeiro' },
]

import { recordDialogFinance5FintechTexts } from '@tc96/locales/pt-BR/blocks/records/record-dialog-finance'
import { defineRecordDialog } from '@tc96/patterns'

export const paymentSchema = defineRecordDialog({
  key: 'finance-payment-fintech',
  headline: {
    title: {
      ...recordDialogFinance5FintechTexts.headline.title,
      required: true,
    },
  },
  properties: [
    {
      currency: 'BRL',
      id: 'amountCents',
      kind: 'money',
      label: recordDialogFinance5FintechTexts.properties.amountCents.label,
      min: 1,
      required: true,
    },
    {
      calendarDay: true,
      id: 'occurredAt',
      kind: 'date',
      label: recordDialogFinance5FintechTexts.properties.occurredAt.label,
      notAfterToday: true,
      placeholder:
        recordDialogFinance5FintechTexts.properties.occurredAt.placeholder,
      required: true,
    },
    {
      id: 'status',
      kind: 'select',
      label: recordDialogFinance5FintechTexts.properties.status.label,
      options: [
        {
          label:
            recordDialogFinance5FintechTexts.properties.status.options.pending
              .label,
          value: 'pending',
        },
        {
          label:
            recordDialogFinance5FintechTexts.properties.status.options.settled
              .label,
          value: 'settled',
        },
      ],
      placeholder:
        recordDialogFinance5FintechTexts.properties.status.placeholder,
      required: true,
    },
    {
      id: 'method',
      kind: 'select',
      label: recordDialogFinance5FintechTexts.properties.method.label,
      options: [
        {
          label:
            recordDialogFinance5FintechTexts.properties.method.options.pix
              .label,
          value: 'pix',
        },
        {
          label:
            recordDialogFinance5FintechTexts.properties.method.options.card
              .label,
          value: 'card',
        },
        {
          label:
            recordDialogFinance5FintechTexts.properties.method.options.boleto
              .label,
          value: 'boleto',
        },
      ],
      placeholder:
        recordDialogFinance5FintechTexts.properties.method.placeholder,
      required: true,
    },
    {
      id: 'lastFour',
      kind: 'text',
      label: recordDialogFinance5FintechTexts.properties.lastFour.label,
      pattern: '^\\d{4}$',
      placeholder:
        recordDialogFinance5FintechTexts.properties.lastFour.placeholder,
      required: true,
      visibleWhen: { equals: 'card', property: 'method' },
    },
    {
      id: 'client',
      kind: 'text',
      label: recordDialogFinance5FintechTexts.properties.client.label,
      placeholder:
        recordDialogFinance5FintechTexts.properties.client.placeholder,
      required: true,
    },
  ],
  defaults: [
    'amountCents',
    'occurredAt',
    'status',
    'client',
    'method',
    'lastFour',
  ],
  groups: [
    {
      id: 'values',
      label: recordDialogFinance5FintechTexts.groups.values.label,
      properties: ['amountCents', 'occurredAt', 'status'],
    },
    {
      id: 'method',
      label: recordDialogFinance5FintechTexts.groups.method.label,
      properties: ['client', 'method', 'lastFour'],
    },
  ],
  texts: recordDialogFinance5FintechTexts.texts,
})

export const paymentToday = '2026-12-01'

export const paymentValues = {
  method: 'pix',
  occurredAt: '2026-12-01',
  status: 'settled',
}

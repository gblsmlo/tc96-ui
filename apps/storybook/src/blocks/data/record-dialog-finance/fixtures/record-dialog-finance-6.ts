import {
  recordDialogFinance6Texts,
  recordDialogFinanceLabels,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-finance'
import { defineRecordDialog } from '@tc96/patterns'

export const adjustmentSchema = defineRecordDialog({
  key: 'finance-statement-adjustment',
  properties: [
    {
      currency: 'BRL',
      id: 'amountCents',
      kind: 'money',
      label: recordDialogFinance6Texts.properties.amountCents.label,
      min: 1,
      required: true,
    },
    {
      id: 'accountId',
      kind: 'select',
      label: recordDialogFinance6Texts.properties.accountId.label,
      placeholder: recordDialogFinance6Texts.properties.accountId.placeholder,
      required: true,
    },
    {
      calendarDay: true,
      id: 'day',
      kind: 'date',
      label: recordDialogFinance6Texts.properties.day.label,
      notAfterToday: true,
      placeholder: recordDialogFinance6Texts.properties.day.placeholder,
      required: true,
    },
    {
      id: 'direction',
      kind: 'select',
      label: recordDialogFinance6Texts.properties.direction.label,
      options: [
        {
          label:
            recordDialogFinance6Texts.properties.direction.options.in.label,
          value: 'in',
        },
        {
          label:
            recordDialogFinance6Texts.properties.direction.options.out.label,
          value: 'out',
        },
      ],
      placeholder: recordDialogFinance6Texts.properties.direction.placeholder,
      required: true,
    },
    {
      id: 'reason',
      kind: 'select',
      label: recordDialogFinance6Texts.properties.reason.label,
      options: [
        {
          label:
            recordDialogFinance6Texts.properties.reason.options.bank_fee.label,
          value: 'bank_fee',
        },
        {
          label:
            recordDialogFinance6Texts.properties.reason.options.interest.label,
          value: 'interest',
        },
        {
          label:
            recordDialogFinance6Texts.properties.reason.options.reversal.label,
          value: 'reversal',
        },
        {
          label:
            recordDialogFinance6Texts.properties.reason.options.correction
              .label,
          value: 'correction',
        },
        {
          label:
            recordDialogFinance6Texts.properties.reason.options.other.label,
          value: 'other',
        },
      ],
      placeholder: recordDialogFinance6Texts.properties.reason.placeholder,
      required: true,
    },
    {
      allowEmpty: true,
      id: 'entryId',
      kind: 'select',
      label: recordDialogFinance6Texts.properties.entryId.label,
      placeholder: recordDialogFinance6Texts.properties.entryId.placeholder,
    },
    {
      allowEmpty: true,
      id: 'categoryId',
      kind: 'select',
      label: recordDialogFinance6Texts.properties.categoryId.label,
      placeholder: recordDialogFinance6Texts.properties.categoryId.placeholder,
    },
  ],
  defaults: [
    'amountCents',
    'accountId',
    'day',
    'direction',
    'reason',
    'entryId',
    'categoryId',
  ],
  groups: [
    {
      id: 'adjustment',
      label: recordDialogFinance6Texts.groups.adjustment.label,
      properties: ['amountCents', 'accountId', 'day', 'direction', 'reason'],
    },
    {
      id: 'links',
      label: recordDialogFinance6Texts.groups.links.label,
      properties: ['entryId', 'categoryId'],
    },
  ],
  texts: recordDialogFinance6Texts.texts,
})

export const adjustmentToday = '2026-12-01'

export const adjustmentValues = {
  accountId: 'itau',
  day: '2026-12-01',
  direction: 'out',
}

export const adjustmentAccounts = [
  {
    label: `Itaú PJ · ${recordDialogFinanceLabels.accountTypes.bank}`,
    value: 'itau',
  },
  {
    label: `Conta de pagamentos · ${recordDialogFinanceLabels.accountTypes.bank}`,
    value: 'conta-pagamentos',
  },
  {
    label: `Reserva de chargeback · ${recordDialogFinanceLabels.accountTypes.other}`,
    value: 'reserva',
  },
]

export const adjustmentCategories = [
  { label: 'Recebimentos Pix', value: 'recebimentos-pix' },
  { label: 'Recebimentos de cartão', value: 'recebimentos-cartao' },
  { label: 'Tarifas', value: 'tarifas' },
]

export const adjustmentEntries = [
  { label: 'Infraestrutura de nuvem', value: 'fin-lanc-1' },
  { label: 'Pagamento da fatura', value: 'fin-lanc-2' },
]

import { recordDialogFinance7Texts } from '@tc96/locales/pt-BR/blocks/records/record-dialog-finance'
import { defineRecordDialog } from '@tc96/patterns'
import { accountTypeIcons } from '@tc96/primitives/lib/vocabulary'

export const transferSchema = defineRecordDialog({
  key: 'finance-transfer',
  headline: {
    title: {
      currency: 'BRL',
      id: 'amountCents',
      kind: 'money',
      label: recordDialogFinance7Texts.headline.title.label,
      min: 1,
      required: true,
    },
  },
  properties: [
    {
      calendarDay: true,
      id: 'dueOn',
      kind: 'date',
      label: recordDialogFinance7Texts.properties.dueOn.label,
      notAfterToday: true,
      placeholder: recordDialogFinance7Texts.properties.dueOn.placeholder,
      required: true,
    },
    {
      id: 'accountId',
      kind: 'select',
      label: recordDialogFinance7Texts.properties.accountId.label,
      placeholder: recordDialogFinance7Texts.properties.accountId.placeholder,
      required: true,
    },
    {
      id: 'counterpartAccountId',
      kind: 'select',
      label: recordDialogFinance7Texts.properties.counterpartAccountId.label,
      placeholder:
        recordDialogFinance7Texts.properties.counterpartAccountId.placeholder,
      required: true,
    },
    {
      allowEmpty: true,
      id: 'categoryId',
      kind: 'select',
      label: recordDialogFinance7Texts.properties.categoryId.label,
      placeholder: recordDialogFinance7Texts.properties.categoryId.placeholder,
    },
  ],
  defaults: ['dueOn', 'accountId', 'counterpartAccountId', 'categoryId'],
  texts: recordDialogFinance7Texts.texts,
})

export const transferToday = '2026-12-01'

export const transferValues = { accountId: 'itau', dueOn: '2026-12-01' }

const digitalAccountMark = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" rx="4" fill="#7c3aed"/><path d="M4 11V5h3.2a2 2 0 0 1 0 4H5.6M8.4 9 11 11" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>',
)}`

export const transferOrigins = [
  { icon: accountTypeIcons.bank, label: 'Itaú PJ', value: 'itau' },
  { icon: accountTypeIcons.bank, label: 'Banco do Brasil', value: 'bb' },
  { icon: accountTypeIcons.cash, label: 'Caixa do escritório', value: 'caixa' },
  {
    icon: accountTypeIcons.bank,
    imageUrl: digitalAccountMark,
    label: 'Conta digital',
    value: 'conta-digital',
  },
]

export const transferDestinations = [
  { icon: accountTypeIcons.bank, label: 'Itaú PJ', value: 'itau' },
  { icon: accountTypeIcons.bank, label: 'Banco do Brasil', value: 'bb' },
  { icon: accountTypeIcons.cash, label: 'Caixa do escritório', value: 'caixa' },
  {
    icon: accountTypeIcons.credit_card,
    label: 'Cartão corporativo',
    value: 'cartao',
  },
  {
    icon: accountTypeIcons.bank,
    imageUrl: digitalAccountMark,
    label: 'Conta digital',
    value: 'conta-digital',
  },
]

export const transferCategories = [
  { label: 'Honorários', value: 'honorarios' },
  { label: 'Reembolsos', value: 'reembolsos' },
  { label: 'Custas processuais', value: 'custas' },
  { label: 'Aluguel', value: 'aluguel' },
  { label: 'Software', value: 'software' },
]

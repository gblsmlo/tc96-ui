import {
  recordDialogFinance2Texts,
  recordDialogFinanceLabels,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-finance'
import { defineRecordDialog } from '@tc96/patterns'

export const caseExpenseSchema = defineRecordDialog({
  key: 'finance-case-expense',
  headline: {
    title: { ...recordDialogFinance2Texts.headline.title, required: true },
  },
  properties: [
    {
      currency: 'BRL',
      id: 'amountCents',
      kind: 'money',
      label: recordDialogFinance2Texts.properties.amountCents.label,
      min: 1,
      required: true,
    },
    {
      allowClear: true,
      calendarDay: true,
      id: 'dueOn',
      kind: 'date',
      label: recordDialogFinance2Texts.properties.dueOn.label,
      notAfterToday: true,
      placeholder: recordDialogFinance2Texts.properties.dueOn.placeholder,
    },
    {
      id: 'accountId',
      kind: 'select',
      label: recordDialogFinance2Texts.properties.accountId.label,
      placeholder: recordDialogFinance2Texts.properties.accountId.placeholder,
      required: true,
    },
    {
      allowEmpty: true,
      id: 'categoryId',
      kind: 'select',
      label: recordDialogFinance2Texts.properties.categoryId.label,
      placeholder: recordDialogFinance2Texts.properties.categoryId.placeholder,
    },
    {
      allowEmpty: true,
      id: 'costCenterId',
      kind: 'select',
      label: recordDialogFinance2Texts.properties.costCenterId.label,
      placeholder:
        recordDialogFinance2Texts.properties.costCenterId.placeholder,
    },
    {
      id: 'reimbursable',
      kind: 'toggle',
      label: recordDialogFinance2Texts.properties.reimbursable.label,
    },
    {
      id: 'receipts',
      kind: 'files',
      label: recordDialogFinance2Texts.properties.receipts.label,
    },
  ],
  defaults: [
    'amountCents',
    'dueOn',
    'accountId',
    'categoryId',
    'costCenterId',
    'reimbursable',
    'receipts',
  ],
  groups: [
    {
      id: 'payment',
      label: recordDialogFinance2Texts.groups.payment.label,
      properties: ['amountCents', 'dueOn', 'accountId'],
    },
    {
      id: 'classification',
      label: recordDialogFinance2Texts.groups.classification.label,
      properties: ['categoryId', 'costCenterId', 'reimbursable', 'receipts'],
    },
  ],
  texts: recordDialogFinance2Texts.texts,
})

export const caseExpenseToday = '2026-12-01'

export const caseExpenseCase = 'Reclamação trabalhista'

export const caseExpenseAccounts = [
  {
    label: `Itaú PJ · ${recordDialogFinanceLabels.accountTypes.bank}`,
    value: 'itau',
  },
  {
    label: `Banco do Brasil · ${recordDialogFinanceLabels.accountTypes.bank}`,
    value: 'bb',
  },
  {
    label: `Caixa do escritório · ${recordDialogFinanceLabels.accountTypes.cash}`,
    value: 'caixa',
  },
  {
    label: `Cartão corporativo · ${recordDialogFinanceLabels.accountTypes.credit_card}`,
    value: 'cartao',
  },
]

export const caseExpenseCategories = [
  { label: 'Custas processuais', value: 'custas' },
  { label: 'Aluguel', value: 'aluguel' },
  { label: 'Software', value: 'software' },
]

export const caseExpenseCostCenters = [
  { label: 'Contencioso cível', value: 'civel' },
  { label: 'Trabalhista', value: 'trabalhista' },
  { label: 'Consultivo', value: 'consultivo' },
]

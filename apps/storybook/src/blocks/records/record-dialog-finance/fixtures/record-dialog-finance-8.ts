import { recordDialogFinance8Texts } from '@tc96/locales/pt-BR/blocks/records/record-dialog-finance'
import { defineRecordDialog } from '@tc96/patterns'

export const expenseSchema = defineRecordDialog({
  key: 'expense',
  headline: {
    title: {
      ...recordDialogFinance8Texts.headline.title,
      id: 'amountCents',
      kind: 'money',
      min: 1,
      required: true,
    },
  },
  properties: [
    {
      display: 'choices',
      id: 'categoryId',
      kind: 'select',
      label: recordDialogFinance8Texts.properties.categoryId.label,
      required: true,
    },
    {
      display: 'choices',
      id: 'owner',
      kind: 'select',
      label: recordDialogFinance8Texts.properties.owner.label,
      options: [
        {
          label: recordDialogFinance8Texts.properties.owner.options.mine.label,
          value: 'mine',
        },
        {
          label: recordDialogFinance8Texts.properties.owner.options.house.label,
          value: 'house',
        },
      ],
    },
  ],
  defaults: ['categoryId', 'owner'],
  texts: recordDialogFinance8Texts.texts,
})

export const expenseValues = {
  amountCents: 4200,
  categoryId: 'market',
  owner: 'house',
}

export const houseExpense = {
  leftCents: 75_320,
  parts: [
    { amountCents: 2520, name: 'Camila' },
    { amountCents: 1680, name: 'Rafael' },
  ],
}

export const ownExpense = { leftCents: 72_800, parts: [] }

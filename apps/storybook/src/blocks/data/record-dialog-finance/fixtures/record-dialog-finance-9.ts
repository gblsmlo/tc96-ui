import {
  recordDialogFinance9Texts,
  recordDialogFinance9Labels,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-finance'
import { defineRecordDialog } from '@tc96/patterns'

export const agreementSchema = defineRecordDialog({
  key: 'house-agreement',
  properties: [
    {
      display: 'choices',
      id: 'mode',
      kind: 'select',
      label: recordDialogFinance9Texts.properties.mode.label,
      options: [
        {
          label: recordDialogFinance9Texts.properties.mode.options.equal.label,
          value: 'equal',
        },
        {
          label: recordDialogFinance9Texts.properties.mode.options.income.label,
          value: 'income',
        },
        {
          label: recordDialogFinance9Texts.properties.mode.options.custom.label,
          value: 'custom',
        },
      ],
      required: true,
    },
    {
      currency: 'BRL',
      id: 'income-camila',
      kind: 'money',
      label: recordDialogFinance9Labels.incomeOf.replace('{name}', 'Camila'),
      visibleWhen: { equals: 'income', property: 'mode' },
    },
    {
      currency: 'BRL',
      id: 'income-rafael',
      kind: 'money',
      label: recordDialogFinance9Labels.incomeOf.replace('{name}', 'Rafael'),
      visibleWhen: { equals: 'income', property: 'mode' },
    },
    {
      id: 'part-camila',
      kind: 'number',
      label: recordDialogFinance9Labels.percentOf.replace('{name}', 'Camila'),
      max: 100,
      min: 0,
      visibleWhen: { equals: 'custom', property: 'mode' },
    },
    {
      id: 'part-rafael',
      kind: 'number',
      label: recordDialogFinance9Labels.percentOf.replace('{name}', 'Rafael'),
      max: 100,
      min: 0,
      visibleWhen: { equals: 'custom', property: 'mode' },
    },
  ],
  defaults: ['mode'],
  groups: [
    {
      id: 'agreement',
      label: recordDialogFinance9Texts.groups.agreement.label,
      properties: [
        'mode',
        'income-camila',
        'income-rafael',
        'part-camila',
        'part-rafael',
      ],
    },
  ],
  texts: recordDialogFinance9Texts.texts,
})

export const agreementValues = {
  'income-camila': 588_000,
  'income-rafael': 392_000,
  mode: 'income',
  'part-camila': 50,
  'part-rafael': 50,
}

export const agreementPeople = [
  {
    equalShare: 50,
    id: 'camila',
    incomeCents: 588_000,
    incomeShare: 60,
    name: 'Camila',
  },
  {
    equalShare: 50,
    id: 'rafael',
    incomeCents: 392_000,
    incomeShare: 40,
    name: 'Rafael',
  },
]

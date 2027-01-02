import { defineRecordDialog } from '@tc96/patterns/records/record-dialog/core'

export const recordDialogFinance8Schema = defineRecordDialog({
  key: 'expense',
  headline: {
    title: {
      id: 'amountCents',
      kind: 'money',
      label: 'How much was it?',
      min: 1,
      placeholder: 'How much was it?',
      required: true,
    },
  },
  properties: [
    {
      display: 'choices',
      id: 'categoryId',
      kind: 'select',
      label: 'What was it for?',
      required: true,
    },
    {
      display: 'choices',
      id: 'owner',
      kind: 'select',
      label: 'Whose is it?',
      options: [
        { label: 'Mine', value: 'mine' },
        { label: 'The house', value: 'house' },
      ],
    },
  ],
  defaults: ['categoryId', 'owner'],
  texts: {
    cancel: 'Cancel',
    close: 'Close',
    saveFailed: 'Could not save the expense.',
    submit: 'Save expense',
    submitting: 'Saving…',
    title: 'New expense',
  },
})

export type RecordDialogFinance8Schema = typeof recordDialogFinance8Schema

import { defineRecordDialog } from '@tc96/patterns/records/record-dialog/core'

export const recordDialogFinance9Schema = defineRecordDialog({
  key: 'house-agreement',
  properties: [
    {
      display: 'choices',
      id: 'mode',
      kind: 'select',
      label: 'Split',
      options: [
        { label: 'Equally', value: 'equal' },
        { label: 'By income', value: 'income' },
        { label: 'We choose', value: 'custom' },
      ],
      required: true,
    },
  ],
  defaults: ['mode'],
  groups: [
    {
      id: 'agreement',
      label: 'How do you split the expenses?',
      properties: ['mode'],
    },
  ],
  texts: {
    cancel: 'Cancel',
    close: 'Close',
    description: 'It counts for every expense of the house from now on.',
    issues: {
      invalid: 'Enter a whole number.',
      range: 'Enter a number from 0 to 100.',
    },
    saveFailed: 'Could not save the agreement.',
    submit: 'Save agreement',
    submitting: 'Saving…',
    title: 'House agreement',
  },
})

export type RecordDialogFinance9Schema = typeof recordDialogFinance9Schema

import { defineRecordDialog } from '@tc96/patterns/record-dialog/core'
import { goalDialogTexts } from '../shared/goal-texts'

export const recordDialogGoals2Schema = defineRecordDialog({
  key: 'goal-split',
  properties: [
    {
      currency: 'BRL',
      id: 'amountCents',
      kind: 'money',
      label: 'Amount to split',
      min: 1,
      placeholder: 'Add the amount',
      required: true,
    },
  ],
  defaults: ['amountCents'],
  groups: [
    { id: 'money', label: 'What was left', properties: ['amountCents'] },
  ],
  texts: {
    ...goalDialogTexts,
    description:
      'Say how much was left and how much goes to each goal. The rest stays as a cushion.',
    saveFailed: 'Could not split the money.',
    submit: 'Put it aside',
    submitting: 'Saving…',
    title: 'Split what was left',
  },
})

export type RecordDialogGoals2Schema = typeof recordDialogGoals2Schema

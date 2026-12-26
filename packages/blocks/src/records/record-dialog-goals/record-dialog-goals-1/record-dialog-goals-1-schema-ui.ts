import { defineRecordDialog } from '@tc96/patterns/record-dialog/core'
import { goalDialogTexts } from '../shared/goal-texts'

export const recordDialogGoals1Schema = defineRecordDialog({
  key: 'goal-plan',
  properties: [
    {
      id: 'name',
      kind: 'text',
      label: 'Name',
      placeholder: 'What is the money for?',
      required: true,
    },
    {
      currency: 'BRL',
      id: 'targetCents',
      kind: 'money',
      label: 'Total cost',
      min: 1,
      placeholder: 'Add the amount',
      required: true,
    },
    {
      calendarDay: true,
      id: 'endsOn',
      kind: 'date',
      label: 'Ready by',
      placeholder: 'Choose the date',
      required: true,
    },
  ],
  defaults: ['name', 'targetCents', 'endsOn'],
  groups: [
    {
      id: 'goal',
      label: 'What you want',
      properties: ['name', 'targetCents', 'endsOn'],
    },
  ],
  texts: {
    ...goalDialogTexts,
    description:
      'Say what it costs and by when. The dialog works out how much to put aside in a month.',
    submit: 'Create goal',
    submitting: 'Creating…',
    title: 'New goal',
  },
})

export type RecordDialogGoals1Schema = typeof recordDialogGoals1Schema

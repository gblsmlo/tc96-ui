import { defineRecordDialog } from '@tc96/patterns/record-dialog/core'

export const recordDialogProjects2Schema = defineRecordDialog({
  key: 'project-date',
  properties: [
    {
      calendarDay: true,
      id: 'targetOn',
      kind: 'date',
      label: 'New date',
      placeholder: 'Choose the new date',
      required: true,
    },
    {
      id: 'reason',
      kind: 'text',
      label: 'Reason',
      placeholder: 'Say why',
      required: true,
    },
    {
      id: 'approverId',
      kind: 'person',
      label: 'Who approves',
      placeholder: 'Choose who approves',
      required: true,
    },
  ],
  defaults: ['targetOn', 'reason', 'approverId'],
  groups: [
    {
      id: 'request',
      label: 'The request',
      properties: ['targetOn', 'reason', 'approverId'],
    },
  ],
  texts: {
    cancel: 'Cancel',
    close: 'Close',
    description:
      'The date only changes after the person you choose approves it.',
    issues: { required: 'Fill in this field.' },
    saveFailed: 'Could not ask for the new date.',
    submit: 'Ask for approval',
    submitting: 'Asking…',
    title: 'Move the target date',
  },
})

export type RecordDialogProjects2Schema = typeof recordDialogProjects2Schema

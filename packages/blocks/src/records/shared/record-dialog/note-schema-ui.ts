import { defineRecordDialog } from '@tc96/patterns/records/record-dialog/core'
import {
  priorityLabels,
  propertyLabels,
  statusLabels,
} from '@tc96/primitives/lib/vocabulary'

const statuses = ['backlog', 'todo', 'in-progress', 'done', 'canceled'] as const

const priorities = ['urgent', 'high', 'medium', 'low'] as const

export const noteRecordDialogSchema = defineRecordDialog({
  key: 'notes',
  headline: {
    title: {
      label: 'Note title',
      placeholder: 'Untitled note',
      required: true,
    },
  },
  properties: [
    {
      icon: 'status',
      id: 'status',
      kind: 'select',
      label: propertyLabels.status,
      options: statuses.map((value) => ({
        appearance: { kind: 'status', value },
        label: statusLabels[value],
        value,
      })),
    },
    {
      allowEmpty: true,
      icon: 'priority',
      id: 'priority',
      kind: 'select',
      label: propertyLabels.priority,
      options: priorities.map((value) => ({
        appearance: { kind: 'priority', value },
        label: priorityLabels[value],
        value,
      })),
    },
    {
      icon: 'person',
      id: 'responsible',
      kind: 'person',
      label: propertyLabels.owner,
    },
  ],
  defaults: ['status', 'priority', 'responsible'],
  texts: {
    titleAncestor: 'Notes',
    discardCancel: 'Keep editing',
    discardConfirm: 'Discard',
    discardDescription: 'What you wrote will be lost.',
    discardTitle: 'Discard the note?',
    cancel: 'Cancel',
    close: 'Close',
    emptyValue: 'No {property}',
    moreProperties: 'More properties',
    saveFailed: 'Could not save the note.',
    submit: 'Create note',
    submitting: 'Saving',
    title: 'New note',
    titleRequired: 'Give the note a title.',
  },
})

export type NoteRecordDialogSchema = typeof noteRecordDialogSchema

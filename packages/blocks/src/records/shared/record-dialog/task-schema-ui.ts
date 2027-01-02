import { defineRecordDialog } from '@tc96/patterns/records/record-dialog/core'
import {
  emptyValueLabels,
  priorityLabels,
  propertyLabels,
  statusLabels,
  visibilityLabels,
} from '@tc96/primitives/lib/vocabulary'

const statuses = ['todo', 'in-progress', 'done', 'canceled'] as const

const priorities = ['urgent', 'high', 'medium', 'low'] as const

const visibilities = ['workspace', 'restricted'] as const

export const taskRecordDialogSchema = defineRecordDialog({
  key: 'tasks',
  headline: {
    title: {
      label: 'Task title',
      placeholder: 'Untitled',
      required: true,
    },
    description: {
      label: 'Task description',
      placeholder: 'Add description...',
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
      display: 'stack',
      icon: 'person',
      id: 'assigneeIds',
      kind: 'people',
      label: propertyLabels.assignees,
      placeholder: emptyValueLabels.display(propertyLabels.owner),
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
      allowClear: true,
      icon: 'due',
      id: 'dueAt',
      kind: 'date',
      label: propertyLabels.dueDate,
    },
    {
      allowEmpty: true,
      icon: 'project',
      id: 'kindId',
      kind: 'select',
      label: propertyLabels.project,
    },
    {
      icon: 'tags',
      id: 'tagIds',
      kind: 'tags',
      label: propertyLabels.tags,
    },
    {
      icon: 'visibility',
      id: 'visibility',
      kind: 'select',
      label: propertyLabels.visibility,
      options: visibilities.map((value) => ({
        icon: value,
        label: visibilityLabels[value],
        value,
      })),
    },
  ],
  defaults: ['status', 'assigneeIds', 'priority'],
  createMore: true,
  texts: {
    titleAncestor: 'Tasks',
    discardCancel: 'Keep editing',
    discardConfirm: 'Discard',
    discardDescription: 'What you wrote will be lost.',
    discardTitle: 'Discard the task?',
    cancel: 'Cancel',
    close: 'Close',
    emptyValue: 'No {property}',
    createMore: 'Create more',
    moreProperties: 'More properties',
    saveFailed: 'Could not save the task.',
    submit: 'Create task',
    submitting: 'Creating',
    title: 'New task',
    titleRequired: 'Give the task a title.',
  },
})

export type TaskRecordDialogSchema = typeof taskRecordDialogSchema

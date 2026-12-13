import { LockSimpleIcon, UsersIcon } from '@phosphor-icons/react'
import {
  createPriorityOptions,
  createStatusOptions,
} from '@tc96/primitives/lib/vocabulary'
import type { PropertyOption } from '@tc96/patterns/properties/core'
import type {
  TasksRecordDialogLabels,
  TasksRecordDialogPropertyId,
} from './types'

export const tasksRecordDialogProperties: readonly TasksRecordDialogPropertyId[] =
  [
    'status',
    'priority',
    'type',
    'assignee',
    'schedule',
    'due',
    'visibility',
    'tags',
  ]

export const defaultTasksRecordDialogProperties: readonly TasksRecordDialogPropertyId[] =
  ['status', 'priority', 'schedule', 'due']

export function createTasksRecordDialogStatusOptions(
  labels: TasksRecordDialogLabels,
): readonly PropertyOption[] {
  return createStatusOptions(['todo', 'in-progress', 'done', 'canceled'], {
    canceled: labels.statusCanceled,
    done: labels.statusCompleted,
    'in-progress': labels.statusInProgress,
    todo: labels.statusPending,
  })
}

export function createTasksRecordDialogPriorityOptions(
  labels: TasksRecordDialogLabels,
): readonly PropertyOption[] {
  return createPriorityOptions(['none', 'urgent', 'high', 'medium', 'low'], {
    high: labels.priorityHigh,
    low: labels.priorityLow,
    medium: labels.priorityMedium,
    none: labels.priorityNone,
    urgent: labels.priorityUrgent,
  })
}

export function createTasksRecordDialogVisibilityOptions(
  labels: TasksRecordDialogLabels,
): readonly PropertyOption[] {
  return [
    { icon: UsersIcon, label: labels.visibilityWorkspace, value: 'workspace' },
    {
      icon: LockSimpleIcon,
      label: labels.visibilityRestricted,
      value: 'restricted',
    },
  ]
}

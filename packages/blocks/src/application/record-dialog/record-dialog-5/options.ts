import {
  createPriorityOptions,
  createStatusOptions,
} from '@tc96/primitives/lib/vocabulary'
import type { PropertyOption } from '@tc96/patterns/properties/core'
import type { RecordDialog5Labels } from './types'

export function createRecordDialog5StatusOptions(
  labels: RecordDialog5Labels,
): readonly PropertyOption[] {
  return createStatusOptions(
    ['backlog', 'todo', 'in-progress', 'done', 'canceled'],
    {
      backlog: labels.statusBacklog,
      canceled: labels.statusCanceled,
      done: labels.statusCompleted,
      'in-progress': labels.statusInProgress,
      todo: labels.statusPlanned,
    },
  )
}

export function createRecordDialog5PriorityOptions(
  labels: RecordDialog5Labels,
): readonly PropertyOption[] {
  return createPriorityOptions(['none', 'urgent', 'high', 'medium', 'low'], {
    high: labels.priorityHigh,
    low: labels.priorityLow,
    medium: labels.priorityMedium,
    none: labels.priorityNone,
    urgent: labels.priorityUrgent,
  })
}

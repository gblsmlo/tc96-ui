import {
  createPriorityOptions,
  createStatusOptions,
} from '@tc96/primitives/lib/vocabulary'
import type { PropertyOption } from '@tc96/patterns/properties/core'
import type { RecordDialog7Labels } from './types'

export function createRecordDialog7StatusOptions(
  labels: RecordDialog7Labels,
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

export function createRecordDialog7PriorityOptions(
  labels: RecordDialog7Labels,
): readonly PropertyOption[] {
  return createPriorityOptions(['none', 'urgent', 'high', 'medium', 'low'], {
    high: labels.priorityHigh,
    low: labels.priorityLow,
    medium: labels.priorityMedium,
    none: labels.priorityNone,
    urgent: labels.priorityUrgent,
  })
}

export function recordDialog7ReposLabel(
  selected: readonly string[],
  fallback: string,
) {
  const [first] = selected
  if (!first) return fallback
  const name = first.split('/')[1] ?? first
  return selected.length > 1 ? `${name} +${selected.length - 1}` : name
}

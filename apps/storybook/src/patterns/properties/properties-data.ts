import type { PersonPropertyOption, PropertyOption } from '@tc96/patterns'
import {
  enVocabularyLabels,
  type PriorityLevel,
  priorityAppearance,
  type StatusCategory,
  statusAppearance,
} from '@tc96/primitives/lib/vocabulary'

export const statusOptions: readonly PropertyOption<StatusCategory>[] = (
  [
    ['todo', enVocabularyLabels.status.todo],
    ['in-progress', enVocabularyLabels.status['in-progress']],
    ['done', enVocabularyLabels.status.done],
    ['canceled', enVocabularyLabels.status.canceled],
  ] as const
).map(([value, label]) => ({ ...statusAppearance[value], label, value }))

export const priorityOptions: readonly PropertyOption<PriorityLevel>[] = (
  [
    ['high', enVocabularyLabels.priority.high],
    ['medium', enVocabularyLabels.priority.medium],
    ['low', enVocabularyLabels.priority.low],
  ] as const
).map(([value, label]) => ({ ...priorityAppearance[value], label, value }))

export const people: readonly PersonPropertyOption[] = [
  { label: 'Bruno Lima', value: 'person-1' },
  { label: 'Ana Souza', value: 'person-2' },
]

export const tagOptions: readonly PropertyOption[] = [
  { label: 'Documents', value: 'documents' },
  { label: 'Follow-up', value: 'return' },
]

export const taskItemIds = [
  'status',
  'priority',
  'assignee',
  'dueDate',
  'tags',
] as const

export type TaskItemId = (typeof taskItemIds)[number]

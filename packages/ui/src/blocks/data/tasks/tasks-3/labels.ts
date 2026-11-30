import { enVocabularyLabels } from '@tc96/ui/lib/vocabulary'
import { defaultTasksLabels, resolveTasksLabels } from '../shared/labels'
import type { Tasks3Labels, Tasks3LabelsOverride } from './types'

export const defaultTasks1Labels: Tasks3Labels = {
  ...defaultTasksLabels,
  pageRange: (first, last, total) =>
    total === 0 ? '0 of 0' : `${first}–${last} of ${total}`,
  pagination: 'Task pagination',
  paginationButtons: {
    first: 'First page',
    last: 'Last page',
    next: 'Next page',
    previous: 'Previous page',
  },
  savePreference: enVocabularyLabels.viewSettings.savePreference,
  description: 'Track the due dates, priorities and assignees of each task.',
  tagPicker: {
    ...defaultTasksLabels.tagPicker,
    count: (count) => (count === 1 ? '1 tag' : `${count} tags`),
  },
  title: 'Tasks',
}

export function resolveTasks1Labels(
  labels: Tasks3LabelsOverride | undefined,
): Tasks3Labels {
  const resolved = resolveTasksLabels(defaultTasks1Labels, labels)
  return {
    ...resolved,
    paginationButtons: {
      ...defaultTasks1Labels.paginationButtons,
      ...labels?.paginationButtons,
    },
  }
}

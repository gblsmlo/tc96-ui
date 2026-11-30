import { enVocabularyLabels } from '@tc96/ui/lib/vocabulary'
import { defaultTasksLabels, resolveTasksLabels } from '../shared/labels'
import type { Tasks1Labels, Tasks1LabelsOverride } from './types'

export const defaultTasks3Labels: Tasks1Labels = {
  ...defaultTasksLabels,
  savePreference: enVocabularyLabels.viewSettings.savePreference,
}

export const resolveTasks3Labels = (
  labels: Tasks1LabelsOverride | undefined,
): Tasks1Labels => resolveTasksLabels(defaultTasks3Labels, labels)

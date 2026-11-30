import { enVocabularyLabels } from '@tc96/ui/lib/vocabulary'
import { defaultTasksLabels, resolveTasksLabels } from '../shared/labels'
import type { Tasks2Labels, Tasks2LabelsOverride } from './types'

export const defaultTasks4Labels: Tasks2Labels = {
  ...defaultTasksLabels,
  savePreference: enVocabularyLabels.viewSettings.savePreference,
}

export const resolveTasks4Labels = (
  labels: Tasks2LabelsOverride | undefined,
): Tasks2Labels => resolveTasksLabels(defaultTasks4Labels, labels)

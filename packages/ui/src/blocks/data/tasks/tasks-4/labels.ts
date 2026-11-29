import { enVocabularyLabels } from '@tc96/ui/lib/vocabulary'
import { defaultTasksLabels, resolveTasksLabels } from '../shared/labels'
import type { Tasks4Labels, Tasks4LabelsOverride } from './types'

export const defaultTasks4Labels: Tasks4Labels = {
  ...defaultTasksLabels,
  savePreference: enVocabularyLabels.viewSettings.savePreference,
}

export const resolveTasks4Labels = (
  labels: Tasks4LabelsOverride | undefined,
): Tasks4Labels => resolveTasksLabels(defaultTasks4Labels, labels)

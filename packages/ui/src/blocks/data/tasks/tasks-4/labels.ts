import { defaultTasksLabels, resolveTasksLabels } from '../shared/labels'
import type { Tasks4Labels, Tasks4LabelsOverride } from './types'

export const defaultTasks2Labels: Tasks4Labels = {
  ...defaultTasksLabels,
  description: 'Track the due dates, priorities and assignees of each task.',
}

export const resolveTasks2Labels = (
  labels: Tasks4LabelsOverride | undefined,
): Tasks4Labels => resolveTasksLabels(defaultTasks2Labels, labels)

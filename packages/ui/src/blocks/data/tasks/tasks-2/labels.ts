import { defaultTasksLabels, resolveTasksLabels } from '../shared/labels'
import type { Tasks2Labels, Tasks2LabelsOverride } from './types'

export const defaultTasks2Labels: Tasks2Labels = {
  ...defaultTasksLabels,
  description: 'Track the due dates, priorities and assignees of each task.',
}

export const resolveTasks2Labels = (
  labels: Tasks2LabelsOverride | undefined,
): Tasks2Labels => resolveTasksLabels(defaultTasks2Labels, labels)

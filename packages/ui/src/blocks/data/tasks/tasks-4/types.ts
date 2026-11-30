import type {
  TasksBaseProps,
  TasksLabels,
  TasksLabelsOverride,
  TasksTableMode,
} from '../shared'

export interface Tasks4Labels extends TasksLabels {
  description: string
}

export type Tasks4LabelsOverride = TasksLabelsOverride<Tasks4Labels>

export type Tasks4Props = TasksBaseProps<Tasks4Labels, TasksTableMode>

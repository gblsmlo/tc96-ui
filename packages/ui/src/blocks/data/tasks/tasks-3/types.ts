import type {
  TasksBaseProps,
  TasksLabels,
  TasksLabelsOverride,
  TasksListMode,
  TasksSavedViewProps,
} from '../shared'

export interface Tasks3Labels extends TasksLabels {
  savePreference: string
}

export type Tasks3LabelsOverride = TasksLabelsOverride<Tasks3Labels>

export type Tasks3Props = TasksBaseProps<Tasks3Labels, TasksListMode> &
  TasksSavedViewProps

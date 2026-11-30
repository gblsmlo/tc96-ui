import type {
  TasksBaseProps,
  TasksLabels,
  TasksLabelsOverride,
  TasksMode,
  TasksSavedViewProps,
} from '../shared'

export interface Tasks1Labels extends TasksLabels {
  savePreference: string
}

export type Tasks1LabelsOverride = TasksLabelsOverride<Tasks1Labels>

export type Tasks1Props = TasksBaseProps<Tasks1Labels, TasksMode> &
  TasksSavedViewProps

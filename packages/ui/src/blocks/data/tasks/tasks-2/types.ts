import type {
  TasksBaseProps,
  TasksLabels,
  TasksLabelsOverride,
  TasksSavedViewProps,
  TasksTableMode,
} from '../shared'

export interface Tasks2Labels extends TasksLabels {
  savePreference: string
}

export type Tasks2LabelsOverride = TasksLabelsOverride<Tasks2Labels>

export type Tasks2Props = TasksBaseProps<Tasks2Labels, TasksTableMode> &
  TasksSavedViewProps

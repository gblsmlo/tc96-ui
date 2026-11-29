import type { ReactNode } from 'react'
import type {
  TasksBaseProps,
  TasksLabels,
  TasksLabelsOverride,
  TasksOption,
  TasksTableMode,
} from '../shared'

export interface Tasks5Labels extends TasksLabels {
  description: string
}

export type Tasks5LabelsOverride = TasksLabelsOverride<Tasks5Labels>

export interface Tasks5CreateOption extends TasksOption {
  icon?: ReactNode
}

export interface Tasks5Props
  extends Omit<TasksBaseProps<Tasks5Labels, TasksTableMode>, 'onCreate'> {
  createOptions?: Tasks5CreateOption[]
  onCreate?: (optionId?: string) => void
}

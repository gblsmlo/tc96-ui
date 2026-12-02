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
  /** The kinds of task the Nova tarefa menu offers. */
  createOptions?: Tasks5CreateOption[]
  /**
   * Renders the Nova tarefa button; called with the chosen kind id, or with no
   * argument when the button has no menu.
   */
  onCreate?: (optionId?: string) => void
}

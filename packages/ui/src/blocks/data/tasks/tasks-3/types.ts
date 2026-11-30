import type { CollectionPaginationButtonLabels } from '@tc96/ui/patterns/collection-pagination/components/collection-pagination'
import type {
  TasksBaseProps,
  TasksLabels,
  TasksLabelsOverride,
  TasksMode,
  TasksPaginationProps,
  TasksSavedViewProps,
} from '../shared'

export interface Tasks3Labels extends TasksLabels {
  pageRange: (first: number, last: number, total: number) => string
  pagination: string
  paginationButtons: CollectionPaginationButtonLabels
  savePreference: string
  description: string
}

export type Tasks3LabelsOverride = TasksLabelsOverride<Tasks3Labels>

export type Tasks3Props = TasksBaseProps<Tasks3Labels, TasksMode> &
  TasksPaginationProps &
  Pick<TasksSavedViewProps, 'onSavePreference'>

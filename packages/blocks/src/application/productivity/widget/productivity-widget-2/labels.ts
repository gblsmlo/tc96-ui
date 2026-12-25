import type { ProductivityWidget2Labels } from './types'

export const defaultProductivityWidget2Labels: Omit<
  ProductivityWidget2Labels,
  'errorDescription' | 'retry'
> = {
  errorTitle: 'Could not load the project',
  loading: 'Loading the project',
  progress: 'Progress',
  subtasks: 'Subtasks',
}

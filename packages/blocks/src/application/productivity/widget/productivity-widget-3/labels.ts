import type { ProductivityWidget3Labels } from './types'

export const defaultProductivityWidget3Labels: Omit<
  ProductivityWidget3Labels,
  'errorDescription' | 'retry'
> = {
  empty: 'No tasks',
  errorTitle: 'Could not load the task progress',
  loading: 'Loading the task progress',
}

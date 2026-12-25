import type { ProductivityWidget5Labels } from './types'

export const defaultProductivityWidget5Labels: Omit<
  ProductivityWidget5Labels,
  'errorDescription' | 'retry'
> = {
  empty: 'No clocks',
  errorTitle: 'Could not load the clocks',
  loading: 'Loading the clocks',
  title: 'Clocks',
}

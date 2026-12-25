import type { ProductivityWidget1Labels } from './types'

export const defaultProductivityWidget1Labels: Omit<
  ProductivityWidget1Labels,
  'errorDescription' | 'retry'
> = {
  empty: 'No events',
  errorTitle: 'Could not load the agenda',
  list: 'Events of the day',
  loading: 'Loading the agenda',
}

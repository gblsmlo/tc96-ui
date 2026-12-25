import type { ProductivityWidget4Labels } from './types'

export const defaultProductivityWidget4Labels: Omit<
  ProductivityWidget4Labels,
  'errorDescription' | 'retry'
> = {
  copy: 'Copy link',
  errorTitle: 'Could not load the event',
  join: 'Join meeting',
  loading: 'Loading the event',
}

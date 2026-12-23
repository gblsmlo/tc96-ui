import type { ListLoadLabels } from './types'

export const defaultListLoadLabels: Pick<
  ListLoadLabels,
  'errorDescription' | 'retry'
> = {
  errorDescription: 'Check your connection and try again.',
  retry: 'Try again',
}

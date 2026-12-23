import type { CardLoadLabels } from './types'

export const defaultCardLoadLabels: Pick<
  CardLoadLabels,
  'errorDescription' | 'retry'
> = {
  errorDescription: 'Check your connection and try again.',
  retry: 'Try again',
}

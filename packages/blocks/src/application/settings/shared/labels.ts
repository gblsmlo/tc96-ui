import type { SettingsLoadLabels } from './types'

export const defaultSettingsLoadLabels: Pick<
  SettingsLoadLabels,
  'errorDescription' | 'retry'
> = {
  errorDescription: 'Check your connection and try again.',
  retry: 'Try again',
}

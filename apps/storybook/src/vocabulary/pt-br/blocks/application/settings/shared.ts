import type { SettingsLoadLabels } from '@tc96/blocks/application/settings/shared/types'

export const settingsLoadLabels: Pick<
  SettingsLoadLabels,
  'errorDescription' | 'retry'
> = {
  errorDescription: 'Verifique sua conexão e tente novamente.',
  retry: 'Tentar novamente',
}

import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsSecurity1Labels } from '@tc96/blocks/settings/settings-security/settings-security-1/types'

const labels: SettingsSecurity1Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar a privacidade',
  loading: 'Carregando privacidade',
  beta: 'Beta',
  description: 'Decida o que é coletado e compartilhado sobre sua conta.',
  pro: 'Pro',
  title: 'Privacidade',
}

export const settingsSecurity1PtBr = { labels }

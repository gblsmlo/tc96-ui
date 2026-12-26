import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsPreference3Labels } from '@tc96/blocks/settings/settings-preference/settings-preference-3/types'

const labels: SettingsPreference3Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar a aparência',
  loading: 'Carregando aparência',
  mode: 'Modo',
  modeDescription: 'Claro, escuro ou a configuração do seu sistema',
  theme: 'Tema',
  themeDescription: 'Cores, raio e fontes da interface',
  title: 'Aparência',
}

export const settingsPreference3PtBr = { labels }

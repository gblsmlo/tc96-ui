import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsPreference1Labels } from '@tc96/blocks/settings/settings-preference/settings-preference-1/types'

const labels: SettingsPreference1Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as preferências',
  loading: 'Carregando preferências',
  displayNames: 'Nomes de exibição',
  displayNamesDescription: 'Como os nomes das pessoas aparecem na interface',
  fontSize: 'Tamanho da fonte',
  fontSizeDescription: 'Ajusta o tamanho do texto em todo o app',
  generalTitle: 'Geral',
  interfaceTitle: 'Interface e tema',
  theme: 'Tema da interface',
  themeDescription: 'Escolha o esquema de cores da interface',
  underlineLinks: 'Sublinhar links',
  underlineLinksDescription: 'Sempre sublinha os títulos das listas',
}

export const settingsPreference1PtBr = { labels }

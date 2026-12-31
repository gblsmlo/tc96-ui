import { settingsLoadLabels } from './shared/settings'
import type { SettingsModule1Labels } from '@tc96/blocks/settings/settings-module/settings-module-1/types'

export const settingsModule1Labels: SettingsModule1Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os módulos',
  loading: 'Carregando módulos',
  add: (name) => `Adicionar ${name}`,
  browseMore: 'Ver mais',
  emptyDescription: 'Os módulos que você pode adicionar aparecem aqui.',
  emptyTitle: 'Nenhum módulo disponível',
  title: 'Módulos disponíveis',
}

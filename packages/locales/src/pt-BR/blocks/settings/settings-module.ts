import { settingsLoadLabels } from './shared/settings'

export const settingsModule1Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os módulos',
  loading: 'Carregando módulos',
  add: (name: string) => `Adicionar ${name}`,
  browseMore: 'Ver mais',
  emptyDescription: 'Os módulos que você pode adicionar aparecem aqui.',
  emptyTitle: 'Nenhum módulo disponível',
  title: 'Módulos disponíveis',
}

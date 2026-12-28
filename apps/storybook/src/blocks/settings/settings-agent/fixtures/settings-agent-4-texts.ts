import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsAgent4Labels } from '@tc96/blocks/settings/settings-agent/settings-agent-4/types'

const labels: SettingsAgent4Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as variáveis',
  loading: 'Carregando variáveis',
  actions: (key) => `Ações de ${key}`,
  add: 'Adicionar variável',
  columnActions: 'Ações',
  columnKey: 'Chave',
  columnValue: 'Valor',
  copy: (key) => `Copiar valor de ${key}`,
  description: 'Variáveis que o runtime define ao iniciar o agente.',
  edit: 'Editar',
  emptyDescription: 'Adicione uma variável para configurar o agente.',
  emptyTitle: 'Nenhuma variável',
  hiddenValue: 'Valor oculto',
  hide: (key) => `Ocultar valor de ${key}`,
  remove: 'Remover',
  reveal: (key) => `Revelar valor de ${key}`,
  title: 'Ambiente',
}

export const settingsAgent4PtBr = { labels }

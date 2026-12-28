import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsAgent7Labels } from '@tc96/blocks/settings/settings-agent/settings-agent-7/types'

const labels: SettingsAgent7Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as skills',
  loading: 'Carregando skills',
  actions: (name) => `Ações de ${name}`,
  add: 'Adicionar skill',
  description: 'Instruções que o agente carrega quando a tarefa precisa.',
  emptyDescription: 'Adicione uma skill para ensinar uma tarefa ao agente.',
  emptyTitle: 'Nenhuma skill ainda',
  remove: 'Remover',
  sources: {
    marketplace: 'Marketplace',
    repository: 'Repositório',
    workspace: 'Workspace',
  },
  title: 'Skills',
  update: (version) => `Atualizar para v${version}`,
  updateAvailable: (version) => `v${version} disponível`,
  version: (version) => `v${version}`,
}

export const settingsAgent7PtBr = { labels }

import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsAgent3Labels } from '@tc96/blocks/settings/settings-agent/settings-agent-3/types'

const labels: SettingsAgent3Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar o acesso',
  loading: 'Carregando acesso',
  actions: (name) => `Ações de ${name}`,
  add: 'Adicionar acesso',
  description: 'Quem encontra o agente e conversa com ele.',
  grantRole: (name) => `Papel de ${name}`,
  grantsDescription: 'Quem usa ou edita o agente, em qualquer visibilidade.',
  grantsEmptyDescription: 'Adicione as pessoas e equipes que usam o agente.',
  grantsEmptyTitle: 'Ainda não compartilhado',
  grantsTitle: 'Pessoas e equipes',
  owner: 'Proprietário',
  private: 'Privado',
  privateDescription: 'Só as pessoas e equipes abaixo encontram o agente',
  remove: 'Remover acesso',
  title: 'Acesso',
  visibility: 'Visibilidade',
  workspace: 'Workspace',
  workspaceDescription: 'Todos do workspace encontram o agente',
}

export const settingsAgent3PtBr = { labels }

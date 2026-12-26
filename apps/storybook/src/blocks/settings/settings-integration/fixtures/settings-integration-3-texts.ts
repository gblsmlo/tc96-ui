import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsIntegration3Labels } from '@tc96/blocks/settings/settings-integration/settings-integration-3/types'

const labels: SettingsIntegration3Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as chaves',
  loading: 'Carregando chaves',
  actions: (name) => `Ações de ${name}`,
  columnActions: 'Ações',
  columnCreated: 'Criada em',
  columnLastUsed: 'Último uso',
  columnName: 'Nome',
  columnStatus: 'Ativa',
  columnToken: 'Token',
  copy: (name) => `Copiar token de ${name}`,
  description: 'Chaves para acessar a API da sua conta.',
  emptyDescription: 'Crie uma chave para acessar a API.',
  emptyTitle: 'Nenhuma chave ainda',
  neverUsed: 'Nunca usada',
  newKey: 'Nova chave',
  revoke: 'Revogar',
  rotate: 'Rotacionar',
  status: (name) => `Ativar ${name}`,
  title: 'Chaves de API',
}

export const settingsIntegration3PtBr = { labels }

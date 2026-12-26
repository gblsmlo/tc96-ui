import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsIntegration4Labels } from '@tc96/blocks/settings/settings-integration/settings-integration-4/types'

const labels: SettingsIntegration4Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as conexões',
  loading: 'Carregando conexões',
  actions: (name) => `Ações de ${name}`,
  connected: 'Conectado',
  description: 'Aplicativos conectados ao seu espaço, agrupados por tipo.',
  disconnect: 'Desconectar',
  emptyDescription: 'As conexões criadas aparecem aqui.',
  emptyTitle: 'Nenhuma conexão',
  manage: 'Gerenciar',
  newConnection: 'Nova conexão',
  review: 'Requer revisão',
  sync: 'Sincronizar',
  title: 'Conexões',
}

export const settingsIntegration4PtBr = { labels }

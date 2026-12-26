import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsIntegration6Labels } from '@tc96/blocks/settings/settings-integration/settings-integration-6/types'

const labels: SettingsIntegration6Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as integrações',
  loading: 'Carregando integrações',
  connect: 'Conectar',
  connectAction: (name) => `Conectar ${name}`,
  description: 'Conecte ferramentas e pause cada integração quando precisar.',
  disconnect: 'Desconectar',
  disconnectAction: (name) => `Desconectar ${name}`,
  emptyDescription: 'As integrações disponíveis aparecem aqui.',
  emptyTitle: 'Nenhuma integração disponível',
  enableAction: (name) => `Ativar ${name}`,
  title: 'Galeria de integrações',
}

export const settingsIntegration6PtBr = { labels }

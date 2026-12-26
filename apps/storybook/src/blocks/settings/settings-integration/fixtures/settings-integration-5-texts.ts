import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsIntegration5Labels } from '@tc96/blocks/settings/settings-integration/settings-integration-5/types'

const labels: SettingsIntegration5Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as integrações',
  loading: 'Carregando integrações',
  channelAction: (appName, channelLabel) => `${channelLabel} em ${appName}`,
  connect: 'Conectar',
  connectAction: (name) => `Conectar ${name}`,
  description: 'Conecte aplicativos e escolha quais eventos eles recebem.',
  disconnect: 'Desconectar',
  disconnectAction: (name) => `Desconectar ${name}`,
  emptyDescription: 'Os aplicativos disponíveis para conexão aparecem aqui.',
  emptyTitle: 'Nenhuma integração disponível',
  title: 'Eventos por integração',
}

export const settingsIntegration5PtBr = { labels }

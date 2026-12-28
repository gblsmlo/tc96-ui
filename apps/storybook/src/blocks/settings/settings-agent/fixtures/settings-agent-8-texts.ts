import { stateLabels } from '../../../../config/vocabulary.ts'
import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsAgent8Labels } from '@tc96/blocks/settings/settings-agent/settings-agent-8/types'

const labels: SettingsAgent8Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os servidores MCP',
  loading: 'Carregando servidores MCP',
  actions: (name) => `Ações de ${name}`,
  add: 'Adicionar servidor',
  description: 'Servidores que dão ferramentas e dados ao agente.',
  edit: 'Editar',
  emptyDescription: 'Adicione um servidor para dar mais ferramentas ao agente.',
  emptyTitle: 'Nenhum servidor MCP ainda',
  reconnect: 'Reconectar',
  remove: 'Remover',
  status: {
    failed: stateLabels.failed,
    offline: stateLabels.offline,
    online: stateLabels.online,
  },
  title: 'Servidores MCP',
  toolCount: (count) => (count === 1 ? '1 ferramenta' : `${count} ferramentas`),
  transports: { http: 'http', stdio: 'stdio' },
}

export const settingsAgent8PtBr = { labels }

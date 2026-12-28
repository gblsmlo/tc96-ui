import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsAgent9Labels } from '@tc96/blocks/settings/settings-agent/settings-agent-9/types'

const labels: SettingsAgent9Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os apps',
  loading: 'Carregando apps',
  description:
    'Apps do workspace que o agente pode usar e o que ele pode fazer.',
  emptyDescription: 'Os apps conectados ao workspace aparecem aqui.',
  emptyTitle: 'Nenhum app conectado',
  permission: (name) => `Permissão em ${name}`,
  title: 'Apps',
}

export const settingsAgent9PtBr = { labels }

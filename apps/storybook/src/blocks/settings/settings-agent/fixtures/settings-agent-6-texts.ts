import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsAgent6Labels } from '@tc96/blocks/settings/settings-agent/settings-agent-6/types'

const labels: SettingsAgent6Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as capacidades',
  loading: 'Carregando capacidades',
  approval: (title) => `Aprovação de ${title}`,
  description: 'O que o agente pode fazer e quando ele pede aprovação antes.',
  emptyDescription: 'O runtime deste agente não oferece capacidades.',
  emptyTitle: 'Nenhuma capacidade',
  title: 'Capacidades',
}

export const settingsAgent6PtBr = { labels }

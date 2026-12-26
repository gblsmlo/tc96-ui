import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsIntegration7Labels } from '@tc96/blocks/settings/settings-integration/settings-integration-7/types'

const labels: SettingsIntegration7Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os conectores',
  loading: 'Carregando conectores',
  action: (name, actionLabel) => `${actionLabel} ${name}`,
  available: 'Disponível',
  build: 'Criar conector',
  connected: 'Conectado',
  description: 'Configure os conectores ou instale novos para o seu espaço.',
  emptyDescription: 'Os conectores disponíveis aparecem aqui.',
  emptyTitle: 'Nenhum conector disponível',
  preview: 'Prévia',
  title: 'Conectores',
}

export const settingsIntegration7PtBr = { labels }

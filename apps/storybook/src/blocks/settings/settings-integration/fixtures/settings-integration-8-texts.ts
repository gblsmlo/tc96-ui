import { dataGridPaginationPtBr } from '../../../../patterns/data-grid/fixtures/data-grid-texts.ts'
import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsIntegration8Labels } from '@tc96/blocks/settings/settings-integration/settings-integration-8/types'

const labels: SettingsIntegration8Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as integrações de API',
  loading: 'Carregando integrações de API',
  callsColumn: 'Chamadas por dia',
  copyAction: (name) => `Copiar chave de ${name}`,
  description: 'Acompanhe as chaves e o uso de cada integração de API.',
  emptyDescription: 'As integrações de API aparecem aqui.',
  emptyTitle: 'Nenhuma integração de API',
  enableAction: (name) => `Ativar ${name}`,
  enabledColumn: 'Ativa',
  integrationColumn: 'Integração',
  keyColumn: 'Chave de API',
  pagination: dataGridPaginationPtBr,
  pauseAll: 'Pausar tudo',
  rowsPerPage: 'Linhas por página',
  title: 'Integrações de API',
}

export const settingsIntegration8PtBr = { labels }

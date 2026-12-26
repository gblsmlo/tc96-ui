import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsIntegration9Labels } from '@tc96/blocks/settings/settings-integration/settings-integration-9/types'

const labels: SettingsIntegration9Labels = {
  ...settingsLoadLabels,
  error: 'Erro',
  errorTitle: 'Não foi possível carregar as conexões',
  loading: 'Carregando conexões',
  actions: (name) => `Ações de ${name}`,
  connection: (name) => `Conexão com ${name}`,
  description: 'Ative os aplicativos que seu espaço usa, agrupados por tipo.',
  emptyDescription: 'As conexões criadas aparecem aqui.',
  emptyTitle: 'Nenhuma conexão',
  manage: 'Gerenciar',
  newConnection: 'Nova conexão',
  review: 'Requer revisão',
  sync: 'Sincronizar',
  title: 'Conexões',
}

export const settingsIntegration9PtBr = { labels }

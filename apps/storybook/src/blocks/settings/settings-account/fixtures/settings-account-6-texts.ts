import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsAccount6Labels } from '@tc96/blocks/settings/settings-account/settings-account-6/types'

const labels: SettingsAccount6Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar o uso',
  loading: 'Carregando uso',
  chartLabel: 'Custo por dia',
  columnIncluded: 'Incluído',
  columnName: 'Produto',
  columnOnDemand: 'Custo sob demanda',
  columnQuantity: 'Quantidade',
  currentPeriod: (period) => `${period} (atual)`,
  description: 'Quanto cada produto custou em um período de cobrança.',
  downloadCsv: 'Baixar CSV',
  emptyDescription: 'O uso aparece aqui assim que um produto é usado.',
  emptyTitle: 'Nenhum uso neste período',
  groupBy: 'Agrupar por',
  period: 'Período de cobrança',
  quantity: (value, unit) => (unit ? `${value} ${unit}` : value),
  resetsOn: (date) => `Reinicia em ${date}`,
  title: 'Uso',
  total: 'Custo total',
}

export const settingsAccount6PtBr = { labels }

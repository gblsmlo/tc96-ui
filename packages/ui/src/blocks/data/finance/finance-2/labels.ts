import { propertyLabels, viewSettingsLabels } from '@tc96/ui/lib/vocabulary'
import { defaultTableLoadLabels } from '../../shared/table/labels'
import type { Finance2Labels, Finance2LabelsOverride } from './types'

export const defaultFinance2Labels: Finance2Labels = {
  ...defaultTableLoadLabels,
  allOptions: 'Todos',
  channels: {
    api: 'API',
    mobile: 'Mobile',
    pos: 'Maquininha',
    web: 'Web',
  },
  clearFilters: viewSettingsLabels.clearFilters,
  clearSelection: 'Limpar seleção',
  columns: {
    amount: 'Valor',
    channel: 'Canal',
    customer: 'Cliente',
    date: 'Data',
    method: 'Método',
    risk: 'Risco',
    select: 'Seleção',
    status: propertyLabels.status,
    transaction: 'Transação',
  },
  columnsMenu: viewSettingsLabels.columns,
  createView: 'Criar visualização',
  density: 'Altura das linhas',
  display: viewSettingsLabels.display,
  empty: 'Nenhuma transação para exibir.',
  errorTitle: 'Não foi possível carregar as transações',
  export: 'Exportar',
  exportSelected: 'Exportar',
  filters: viewSettingsLabels.filters,
  flag: 'Sinalizar',
  loaded: (loaded, total) => `${loaded} de ${total} carregadas`,
  loading: 'Carregando transações',
  methodEnding: (method, lastFour) => `${method} com final ${lastFour}`,
  methods: {
    'apple-pay': 'Apple Pay',
    card: 'Cartão',
    'google-pay': 'Google Pay',
    paypal: 'PayPal',
  },
  refresh: 'Atualizar',
  refund: 'Estornar',
  risk: (band, score) => `Risco ${band}, ${score}`,
  riskBands: {
    high: 'alto',
    low: 'baixo',
    medium: 'médio',
  },
  search: 'Buscar id, cliente ou cartão',
  searchViews: 'Buscar visualizações',
  selectAll: 'Selecionar todas as transações carregadas',
  selected: (count, amount) =>
    count === 1
      ? `1 selecionada · Total de ${amount}`
      : `${count} selecionadas · Total de ${amount}`,
  selectionActions: 'Ações das transações selecionadas',
  selectRow: (transactionId) => `Selecionar ${transactionId}`,
  sortBy: viewSettingsLabels.sortBy,
  statuses: {
    failed: 'Falhou',
    pending: 'Pendente',
    refunded: 'Estornada',
    settled: 'Liquidada',
  },
  title: 'Transações',
  toolbar: 'Controles das transações',
  viewSettings: 'Configurações de visualização',
  views: 'Visualizações',
}

export function resolveFinance2Labels(
  labels: Finance2LabelsOverride | undefined,
): Finance2Labels {
  return {
    ...defaultFinance2Labels,
    ...labels,
    channels: { ...defaultFinance2Labels.channels, ...labels?.channels },
    columns: { ...defaultFinance2Labels.columns, ...labels?.columns },
    methods: { ...defaultFinance2Labels.methods, ...labels?.methods },
    riskBands: { ...defaultFinance2Labels.riskBands, ...labels?.riskBands },
    statuses: { ...defaultFinance2Labels.statuses, ...labels?.statuses },
  }
}

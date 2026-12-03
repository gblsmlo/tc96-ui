import {
  enVocabularyLabels,
  propertyLabels,
  viewSettingsLabels,
} from '@tc96/ui/lib/vocabulary'
import {
  defaultTableLoadLabels,
  defaultTableSettingsLabels,
} from '../shared/table/labels'
import type { MarketingLabels, MarketingLabelsOverride } from './types'

export const defaultMarketingLabels: MarketingLabels = {
  ...defaultTableLoadLabels,
  ...defaultTableSettingsLabels,
  channels: {
    display: enVocabularyLabels.viewSettings.display,
    email: 'E-mail',
    search: 'Busca',
    social: 'Social',
    video: 'Vídeo',
  },
  clearFilters: viewSettingsLabels.clearFilters,
  columns: {
    actions: 'Ações',
    campaign: 'Campanha',
    conversions: 'Conversões',
    cpa: 'CPA',
    newBuyers: 'Novos compradores',
    roas: 'ROAS',
    spend: 'Investimento',
    status: propertyLabels.status,
    trend: 'Tendência',
  },
  columnsMenu: viewSettingsLabels.columns,
  create: 'Nova campanha',
  delta: (direction, favorable) =>
    direction === 'flat'
      ? 'Sem variação'
      : `${direction === 'up' ? 'Alta' : 'Queda'} ${favorable ? 'favorável' : 'desfavorável'} de`,
  density: 'Altura das linhas',
  display: viewSettingsLabels.display,
  empty: 'Nenhuma campanha para exibir.',
  errorTitle: 'Não foi possível carregar as campanhas',
  export: 'Exportar',
  filterAll: 'Todos',
  filters: viewSettingsLabels.filters,
  loading: 'Carregando campanhas',
  newBuyersShare: (percent) => `${percent} de novos compradores`,
  ofBudget: (percent) => `${percent} do orçamento`,
  pageSize: 'Linhas por página',
  period: (from, to) => `${from} a ${to}`,
  roasOfTarget: (value, target) => `ROAS ${value}, meta ${target}`,
  rowActionsFor: (campaign) => `Ações de ${campaign}`,
  search: 'Buscar campanhas',
  settings: 'Configurações',
  sortBy: viewSettingsLabels.sortBy,
  statuses: {
    active: 'Ativa',
    ended: 'Encerrada',
    learning: 'Em aprendizado',
    paused: 'Pausada',
  },
  subtitle: (total, active, period) =>
    `${total} campanhas · ${active} ativas na visão · ${period}`,
  title: 'Desempenho de campanhas',
  toolbar: 'Controles das campanhas',
  trendSummary: (from, to) => `Tendência de ${from} para ${to} no período`,
}

export function resolveMarketingLabels(
  labels: MarketingLabelsOverride | undefined,
): MarketingLabels {
  return {
    ...defaultMarketingLabels,
    ...labels,
    channels: { ...defaultMarketingLabels.channels, ...labels?.channels },
    columns: { ...defaultMarketingLabels.columns, ...labels?.columns },
    densities: { ...defaultMarketingLabels.densities, ...labels?.densities },
    statuses: { ...defaultMarketingLabels.statuses, ...labels?.statuses },
  }
}

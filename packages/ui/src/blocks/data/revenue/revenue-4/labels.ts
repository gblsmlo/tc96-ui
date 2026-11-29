import { propertyLabels, viewSettingsLabels } from '@tc96/ui/lib/vocabulary'
import { defaultTableLoadLabels } from '../../shared/table/labels'
import type { Revenue4Labels, Revenue4LabelsOverride } from './types'

export const defaultRevenue4Labels: Revenue4Labels = {
  ...defaultTableLoadLabels,
  allOptions: 'Todas',
  atRiskArr: 'ARR em risco',
  clearFilters: viewSettingsLabels.clearFilters,
  collapseAll: 'Recolher tudo',
  columns: {
    account: 'Conta',
    actions: 'Ações',
    arr: 'ARR',
    health: 'Saúde',
    nrr: 'NRR',
    owner: propertyLabels.owner,
    renewal: 'Renovação',
  },
  columnsMenu: viewSettingsLabels.columns,
  densities: {
    compact: 'Compacta',
    'extra-tall': 'Extra alta',
    medium: 'Média',
    short: 'Padrão',
    tall: 'Alta',
  },
  density: 'Altura das linhas',
  description: 'Retenção líquida e renovações de toda a carteira.',
  display: viewSettingsLabels.display,
  empty: 'Nenhuma conta para exibir.',
  errorTitle: 'Não foi possível carregar as contas',
  expandAll: 'Expandir tudo',
  export: 'Exportar',
  filters: viewSettingsLabels.filters,
  filtersTrigger: (label, activeFilters) => `${label} (${activeFilters})`,
  groupToggle: (region, collapsed) =>
    `${collapsed ? 'Expandir' : 'Recolher'} ${region}`,
  health: {
    atRisk: 'Em risco',
    healthy: 'Saudável',
    watch: 'Atenção',
  },
  kpis: 'Indicadores da carteira',
  loading: 'Carregando contas',
  nextRenewal: (date) => `Próxima ${date}`,
  nrrTrend: (direction) => (direction === 'up' ? 'Em expansão' : 'Em retração'),
  portfolioNrr: 'NRR da carteira',
  rowActionsFor: (account) => `Ações de ${account}`,
  search: 'Buscar contas',
  title: 'Receita por região',
  toolbar: 'Controles das contas',
  totalArr: 'ARR total',
}

export function resolveRevenue4Labels(
  labels: Revenue4LabelsOverride | undefined,
): Revenue4Labels {
  return {
    ...defaultRevenue4Labels,
    ...labels,
    columns: { ...defaultRevenue4Labels.columns, ...labels?.columns },
    densities: { ...defaultRevenue4Labels.densities, ...labels?.densities },
    health: { ...defaultRevenue4Labels.health, ...labels?.health },
  }
}

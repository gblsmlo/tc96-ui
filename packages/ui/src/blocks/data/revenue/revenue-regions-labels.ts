import { propertyLabels, viewSettingsLabels } from '@tc96/ui/lib/vocabulary'
import { defaultTableLoadLabels } from '../shared/table/labels'
import type {
  RevenueRegionsLabels,
  RevenueRegionsLabelsOverride,
} from './types'

export const defaultRevenueRegionsLabels: RevenueRegionsLabels = {
  ...defaultTableLoadLabels,
  allOptions: 'Todas',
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
  loading: 'Carregando contas',
  nextRenewal: (date) => `Próxima ${date}`,
  nrrTrend: (direction) => (direction === 'up' ? 'Em expansão' : 'Em retração'),
  rowActionsFor: (account) => `Ações de ${account}`,
  search: 'Buscar contas',
  title: 'Receita por região',
  toolbar: 'Controles das contas',
}

export function resolveRevenueRegionsLabels(
  labels: RevenueRegionsLabelsOverride | undefined,
): RevenueRegionsLabels {
  return {
    ...defaultRevenueRegionsLabels,
    ...labels,
    columns: { ...defaultRevenueRegionsLabels.columns, ...labels?.columns },
    densities: {
      ...defaultRevenueRegionsLabels.densities,
      ...labels?.densities,
    },
    health: { ...defaultRevenueRegionsLabels.health, ...labels?.health },
  }
}

import {
  collectionViewType,
  defineCollectionView,
} from '@tc96/ui/patterns/collection-view/core'
import { revenueRegionsHealthOrder } from './revenue-regions-options'
import type { RevenueRegionsAccount } from './types'

export const revenueRegionsView = defineCollectionView({
  key: 'revenue-regions',
  record: {
    type: collectionViewType<RevenueRegionsAccount>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'account', size: 280, loading: 'title' },
    { id: 'owner', size: 220, hideable: true, loading: 'avatar' },
    { id: 'health', size: 130, hideable: true, loading: 'badge' },
    { id: 'arr', size: 150, align: 'end', hideable: true, loading: 'text' },
    { id: 'nrr', size: 130, align: 'end', hideable: true, loading: 'text' },
    { id: 'renewal', size: 190, align: 'end', hideable: true, loading: 'text' },
  ],
  filters: { health: { options: revenueRegionsHealthOrder, icon: 'health' } },
  groupings: { region: { field: 'regionId', options: 'regions' } },
  events: {
    collapseGroups: collectionViewType<readonly string[]>(),
    export: collectionViewType<null>(),
    search: collectionViewType<string>(),
  },
  density: true,
  defaults: { groupBy: 'region' },
  labels: {
    columns: {
      account: 'Conta',
      owner: 'Responsável',
      health: 'Saúde',
      arr: 'ARR',
      nrr: 'NRR',
      renewal: 'Renovação',
    },
    filters: { health: 'Saúde' },
    options: {
      health: { healthy: 'Saudável', watch: 'Atenção', atRisk: 'Em risco' },
    },
    anyValue: { health: 'Todas' },
    groupings: { region: 'Região' },
  },
  texts: {
    collapseAll: 'Recolher tudo',
    empty: 'Nenhuma conta para exibir.',
    emptyFiltered: 'Nenhuma conta com esses filtros.',
    errorDescription: 'Verifique sua conexão e tente novamente.',
    errorTitle: 'Não foi possível carregar as contas',
    expandAll: 'Expandir tudo',
    export: 'Exportar',
    loading: 'Carregando contas',
    nextRenewal: 'Próxima {date}',
    nrrDown: 'Em retração',
    nrrUp: 'Em expansão',
    retry: 'Tentar novamente',
    search: 'Buscar contas',
    title: 'Receita por região',
    toolbar: 'Controles das contas',
  },
})

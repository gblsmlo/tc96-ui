import {
  collectionViewType,
  defineCollectionView,
} from '@tc96/ui/patterns/collection-view/core'
import { marketingStatuses } from './marketing-options'
import type { MarketingCampaign } from './types'

const columnLabels = {
  campaign: 'Campanha',
  status: 'Status',
  spend: 'Investimento',
  conversions: 'Conversões',
  trend: 'Tendência',
  cpa: 'CPA',
  roas: 'ROAS',
  newBuyers: 'Novos compradores',
}

export const marketingView = defineCollectionView({
  key: 'marketing',
  record: {
    type: collectionViewType<MarketingCampaign>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'campaign', size: 300, loading: 'title' },
    { id: 'status', size: 150, hideable: true, loading: 'badge' },
    { id: 'spend', size: 170, align: 'end', hideable: true, loading: 'text' },
    {
      id: 'conversions',
      size: 140,
      align: 'end',
      hideable: true,
      loading: 'text',
    },
    { id: 'trend', size: 130, hideable: true, loading: 'text' },
    { id: 'cpa', size: 130, align: 'end', hideable: true, loading: 'text' },
    { id: 'roas', size: 170, hideable: true, loading: 'text' },
    { id: 'newBuyers', size: 190, hideable: true, loading: 'text' },
  ],
  sorts: [
    'campaign',
    'status',
    'spend',
    'conversions',
    'cpa',
    'roas',
    'newBuyers',
  ],
  filters: { status: { options: marketingStatuses, icon: 'status' } },
  actions: {
    open: { on: 'row' },
    duplicate: { on: 'row' },
    pause: { on: 'row', tone: 'destructive' },
  },
  events: {
    export: collectionViewType<null>(),
    search: collectionViewType<string>(),
  },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  density: true,
  labels: {
    columns: columnLabels,
    sorts: {
      campaign: columnLabels.campaign,
      status: columnLabels.status,
      spend: columnLabels.spend,
      conversions: columnLabels.conversions,
      cpa: columnLabels.cpa,
      roas: columnLabels.roas,
      newBuyers: columnLabels.newBuyers,
    },
    filters: { status: columnLabels.status },
    options: {
      status: {
        active: 'Ativa',
        learning: 'Em aprendizado',
        paused: 'Pausada',
        ended: 'Encerrada',
      },
    },
    anyValue: { status: 'Todos' },
    actions: {
      open: 'Abrir campanha',
      duplicate: 'Duplicar',
      pause: 'Pausar',
    },
  },
  texts: {
    channels: {
      display: 'Display',
      email: 'E-mail',
      search: 'Busca',
      social: 'Social',
      video: 'Vídeo',
    },
    create: 'Nova campanha',
    delta: {
      down: {
        favorable: 'Queda favorável de',
        unfavorable: 'Queda desfavorável de',
      },
      flat: 'Sem variação',
      up: {
        favorable: 'Alta favorável de',
        unfavorable: 'Alta desfavorável de',
      },
    },
    empty: 'Nenhuma campanha para exibir.',
    emptyFiltered: 'Nenhuma campanha para exibir.',
    errorTitle: 'Não foi possível carregar as campanhas',
    export: 'Exportar',
    loading: 'Carregando campanhas',
    newBuyersShare: '{percent} de novos compradores',
    ofBudget: '{percent} do orçamento',
    pagination: 'Paginação da tabela',
    roasOfTarget: 'ROAS {value}, meta {target}',
    search: 'Buscar campanhas',
    title: 'Desempenho de campanhas',
    toolbar: 'Controles das campanhas',
    trendSummary: 'Tendência de {from} para {to} no período',
  },
})

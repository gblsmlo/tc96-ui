import { propertyLabels } from '../../../vocabulary.ts'
import type { Dashboard2Labels } from '@tc96/blocks/application/dashboard/dashboard-2/types'

const labels: Dashboard2Labels = {
  columnActions: 'Ações',
  columnCustomer: 'Cliente',
  columnOrder: 'Pedido',
  columnPlacedAt: 'Data',
  columnStatus: propertyLabels.status,
  columnTotal: 'Total',
  description: 'Receita por canal contra o plano do período.',
  emptyDescription: 'As vendas aparecem aqui assim que forem registradas.',
  emptyTitle: 'Nenhuma venda registrada',
  errorDescription: 'Tente novamente em instantes.',
  errorTitle: 'Não foi possível carregar as vendas',
  export: 'Exportar',
  indicators: 'Indicadores',
  loading: 'Carregando receita do varejo',
  mixLabel: 'Participação de cada canal na receita do período',
  mixSummary: (items) =>
    items.map((item) => `${item.label}: ${item.total}`).join('; '),
  mixTitle: 'Mix de canais',
  nextPage: 'Próxima página',
  noOrders: 'Nenhum pedido no período',
  ordersTitle: 'Pedidos recentes',
  pageOf: (page, pageCount) => `Página ${page} de ${pageCount}`,
  pagination: 'Paginação dos pedidos',
  period: 'Período',
  planSeries: 'Plano',
  previousPage: 'Página anterior',
  retry: 'Tentar novamente',
  rowActionsFor: (order) => `Ações de ${order}`,
  salesLabel: 'Vendas por canal ao longo do período',
  salesSummary: (items) =>
    items.map((item) => `${item.label}: ${item.total}`).join('; '),
  salesTitle: 'Vendas por canal',
  search: 'Buscar pedido ou cliente',
  sortBy: (column) => `Ordenar por ${column}`,
  title: 'Receita do varejo',
}

export const dashboard2PtBr = { labels }

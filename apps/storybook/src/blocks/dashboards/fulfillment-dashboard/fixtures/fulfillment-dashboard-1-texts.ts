import { propertyLabels } from '../../../../config/vocabulary.ts'
import type { FulfillmentDashboard1Labels } from '@tc96/blocks/dashboards/fulfillment-dashboard/fulfillment-dashboard-1/types'

const labels: FulfillmentDashboard1Labels = {
  capacityLabel: 'Capacidade utilizada por centro de distribuição',
  capacitySummary: (items) =>
    items
      .map((item) => `${item.label}: ${item.used} de ${item.capacity}`)
      .join('; '),
  capacityTitle: 'Capacidade por centro',
  capacityTotal: 'Capacidade',
  capacityUsed: 'Utilizada',
  columnActions: 'Ações',
  columnDelay: 'Atraso',
  columnHub: 'Centro',
  columnOrder: 'Pedido',
  columnReason: 'Motivo',
  columnStatus: propertyLabels.status,
  delay: (hours) => `${hours} h`,
  description: 'Pedidos parados, onde estão e há quanto tempo.',
  emptyDescription: 'As exceções aparecem aqui assim que forem registradas.',
  emptyTitle: 'Nenhuma exceção de expedição',
  errorDescription: 'Tente novamente em instantes.',
  errorTitle: 'Não foi possível carregar as exceções',
  exceptionsTitle: 'Exceções abertas',
  export: 'Exportar',
  filter: 'Filtrar por status',
  indicators: 'Indicadores',
  loading: 'Carregando exceções de expedição',
  firstPage: 'Primeira página',
  lastPage: 'Última página',
  nextPage: 'Próxima página',
  noExceptions: 'Nenhuma exceção para este filtro',
  pagination: 'Paginação das exceções',
  period: 'Período',
  previousPage: 'Página anterior',
  reasonsLabel: 'Exceções por motivo',
  reasonsSummary: (items) =>
    items.map((item) => `${item.label}: ${item.value}`).join('; '),
  reasonsTitle: 'Motivos',
  retry: 'Tentar novamente',
  rowActionsFor: (order) => `Ações de ${order}`,
  search: 'Buscar pedido',
  title: 'Exceções de expedição',
  trend: { down: 'Queda de', flat: 'Sem variação', up: 'Alta de' },
}

export const fulfillmentDashboard1PtBr = { labels }

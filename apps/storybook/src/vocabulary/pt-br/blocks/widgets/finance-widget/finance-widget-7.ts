import { propertyLabels } from '../../../vocabulary.ts'
import { widgetLoadLabels } from '../widget-load-labels.ts'
import type { FinanceWidget7Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-7/types'

const labels: FinanceWidget7Labels = {
  ...widgetLoadLabels,
  errorTitle: 'Não foi possível carregar os ativos',
  loading: 'Carregando ativos',
  columnChange: 'Variação',
  columnName: 'Ativo',
  columnPrice: 'Preço',
  columnStatus: propertyLabels.status,
  emptyDescription: 'Nenhum ativo para mostrar agora.',
  emptyTitle: 'Sem ativos',
  noResultDescription: 'Tente buscar por outro nome.',
  noResultTitle: 'Nenhum ativo encontrado',
  search: 'Buscar ativos',
  searchPlaceholder: 'Buscar ativos',
  statuses: {
    delayed: 'Atrasado',
    halted: 'Suspenso',
    live: 'Ao vivo',
  },
  title: 'Maiores variações',
}

export const financeWidget7PtBr = { labels }

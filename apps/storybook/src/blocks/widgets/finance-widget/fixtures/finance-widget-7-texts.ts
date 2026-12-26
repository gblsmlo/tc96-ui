import { propertyLabels } from '../../../../config/vocabulary.ts'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'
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
  activeFilters: (count) => `Filtrar (${count})`,
  clearFilters: 'Limpar filtros',
  filter: 'Filtrar',
  noResultDescription: 'Tente outro status.',
  noResultTitle: 'Nenhum ativo encontrado',
  statuses: {
    delayed: 'Atrasado',
    halted: 'Suspenso',
    live: 'Ao vivo',
  },
  title: 'Maiores variações',
  trend: { down: 'Queda', flat: 'Sem variação', up: 'Alta' },
}

export const financeWidget7PtBr = { labels }

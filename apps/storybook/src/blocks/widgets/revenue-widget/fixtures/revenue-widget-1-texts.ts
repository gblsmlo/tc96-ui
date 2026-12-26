import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'
import type { RevenueWidget1Labels } from '@tc96/blocks/widgets/revenue-widget/revenue-widget-1/types'

const labels: RevenueWidget1Labels = {
  ...widgetLoadLabels,
  errorTitle: 'Não foi possível carregar o ranking',
  loading: 'Carregando ranking',
  emptyDescription: 'O ranking aparece aqui quando houver vendas no período.',
  emptyTitle: 'Nenhum resultado no período',
  range: 'Período',
  ranges: {
    '7d': 'Últimos 7 dias',
    '12m': 'Últimos 12 meses',
    '30d': 'Últimos 30 dias',
  },
  rank: (position) => `Posição ${position}`,
  title: 'Ranking de vendedores',
}

export const revenueWidget1PtBr = { labels }

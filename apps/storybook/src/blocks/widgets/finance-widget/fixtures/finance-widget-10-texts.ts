import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'
import type { FinanceWidget10Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-10/types'

const labels: FinanceWidget10Labels = {
  ...widgetLoadLabels,
  errorTitle: 'Não foi possível carregar os ativos',
  loading: 'Carregando ativos',
  empty: 'Sem ativos',
  list: 'Líderes de mercado',
  trend: { down: 'Queda de', flat: 'Sem variação', up: 'Alta de' },
}

export const financeWidget10PtBr = { labels }

import type { FinanceWidget1Labels } from '@tc96/blocks/application/finance/widget/finance-widget-1'
import { widgetLoadLabels } from '../../widget-load-labels.ts'

const labels: FinanceWidget1Labels = {
  ...widgetLoadLabels,
  empty: 'Sem categorias',
  limit: 'Limite',
  spent: 'Gasto',
  errorTitle: 'Não foi possível carregar o orçamento',
  loading: 'Carregando o orçamento',
}

export const financeWidget1PtBr = { labels }

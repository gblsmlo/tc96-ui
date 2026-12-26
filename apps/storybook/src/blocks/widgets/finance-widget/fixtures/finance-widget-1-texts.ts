import type { FinanceWidget1Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-1'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

const labels: FinanceWidget1Labels = {
  ...widgetLoadLabels,
  empty: 'Sem categorias',
  limit: 'Limite',
  spent: 'Gasto',
  errorTitle: 'Não foi possível carregar o orçamento',
  loading: 'Carregando o orçamento',
}

export const financeWidget1PtBr = { labels }

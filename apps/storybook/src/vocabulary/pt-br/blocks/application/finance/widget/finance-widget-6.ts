import type { FinanceWidget6Labels } from '@tc96/blocks/application/finance/widget/finance-widget-6'
import { widgetLoadLabels } from '../../widget-load-labels.ts'

const labels: FinanceWidget6Labels = {
  ...widgetLoadLabels,
  empty: 'Sem transações',
  errorTitle: 'Não foi possível carregar as transações',
  loading: 'Carregando as transações',
}

export const financeWidget6PtBr = { labels }

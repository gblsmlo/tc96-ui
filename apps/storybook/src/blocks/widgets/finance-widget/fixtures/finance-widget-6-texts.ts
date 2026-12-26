import type { FinanceWidget6Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-6'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

const labels: FinanceWidget6Labels = {
  ...widgetLoadLabels,
  empty: 'Sem transações',
  errorTitle: 'Não foi possível carregar as transações',
  loading: 'Carregando as transações',
}

export const financeWidget6PtBr = { labels }

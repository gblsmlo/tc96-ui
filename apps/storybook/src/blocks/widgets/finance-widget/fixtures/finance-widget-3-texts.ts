import type { FinanceWidget3Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-3'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

const labels: FinanceWidget3Labels = {
  ...widgetLoadLabels,
  count: (count) => (count === 1 ? '1 fatura' : `${count} faturas`),
  empty: 'Sem faturas',
  total: 'Total em aberto',
  errorTitle: 'Não foi possível carregar as faturas',
  loading: 'Carregando as faturas',
}

export const financeWidget3PtBr = { labels }

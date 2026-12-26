import type { FinanceWidget2Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-2'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

const labels: FinanceWidget2Labels = {
  ...widgetLoadLabels,
  empty: 'Sem movimentos',
  expenses: 'Saídas',
  income: 'Entradas',
  net: 'Saldo',
  errorTitle: 'Não foi possível carregar o fluxo de caixa',
  loading: 'Carregando o fluxo de caixa',
}

export const financeWidget2PtBr = { labels }

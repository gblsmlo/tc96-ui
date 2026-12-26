import type { FinanceWidget5Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-5'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

const labels: FinanceWidget5Labels = {
  ...widgetLoadLabels,
  high: 'Risco alto',
  low: 'Risco baixo',
  errorTitle: 'Não foi possível carregar a pontuação',
  loading: 'Carregando a pontuação',
}

export const financeWidget5PtBr = { labels }

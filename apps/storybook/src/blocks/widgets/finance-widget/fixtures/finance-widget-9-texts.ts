import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'
import type { FinanceWidget9Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-9/types'

const labels: FinanceWidget9Labels = {
  ...widgetLoadLabels,
  errorTitle: 'Não foi possível carregar o saldo',
  loading: 'Carregando o saldo',
  change: 'nos últimos 6 meses',
  chart: 'Saldo por mês',
  empty: 'Sem histórico',
  trend: { down: 'Queda', flat: 'Sem variação', up: 'Alta' },
}

export const financeWidget9PtBr = { labels }

import type { FinanceWidget4Labels } from '@tc96/blocks/application/finance/widget/finance-widget-4'
import { widgetLoadLabels } from '../../widget-load-labels.ts'

const labels: FinanceWidget4Labels = {
  ...widgetLoadLabels,
  empty: 'Sem segmentos',
  trend: { down: 'Queda', flat: 'Sem variação', up: 'Alta' },
  errorTitle: 'Não foi possível carregar a participação de mercado',
  loading: 'Carregando a participação de mercado',
}

export const financeWidget4PtBr = { labels }

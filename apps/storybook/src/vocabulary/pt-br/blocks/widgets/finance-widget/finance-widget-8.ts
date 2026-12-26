import { widgetLoadLabels } from '../widget-load-labels.ts'
import type { FinanceWidget8Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-8/types'

const labels: FinanceWidget8Labels = {
  ...widgetLoadLabels,
  errorTitle: 'Não foi possível carregar o ativo',
  loading: 'Carregando o ativo',
  trend: { down: 'Queda', flat: 'Sem variação', up: 'Alta' },
}

export const financeWidget8PtBr = { labels }

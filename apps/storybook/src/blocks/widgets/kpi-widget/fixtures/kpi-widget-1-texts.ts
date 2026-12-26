import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'
import type { KpiWidget1Labels } from '@tc96/blocks/widgets/kpi-widget/kpi-widget-1/types'

const labels: KpiWidget1Labels = {
  ...widgetLoadLabels,
  errorTitle: 'Não foi possível carregar as métricas',
  loading: 'Carregando métricas',
  emptyDescription: 'As métricas aparecem aqui quando houver dados.',
  emptyTitle: 'Nenhuma métrica ainda',
  title: 'Métricas',
  trend: { down: 'Queda de', flat: 'Sem variação', up: 'Alta de' },
}

export const kpiWidget1PtBr = { labels }

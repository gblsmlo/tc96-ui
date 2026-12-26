import type { GamificationWidget6Labels } from '@tc96/blocks/widgets/gamification-widget/gamification-widget-6'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

const labels: GamificationWidget6Labels = {
  ...widgetLoadLabels,
  active: 'estudou',
  days: (days) => (days === 1 ? 'dia seguido' : 'dias seguidos'),
  empty: 'Sem dias registrados',
  inactive: 'sem estudo',
  list: 'Dias de estudo',
  today: 'hoje',
  week: 'Últimos 7 dias',
  errorTitle: 'Não foi possível carregar a sequência',
  loading: 'Carregando a sequência',
}

export const gamificationWidget6PtBr = { labels }

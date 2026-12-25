import type { GamificationWidget1Labels } from '@tc96/blocks/application/gamification/widget/gamification-widget-1'
import { widgetLoadLabels } from '../../widget-load-labels.ts'

const labels: GamificationWidget1Labels = {
  ...widgetLoadLabels,
  count: (unlocked, total) => `${unlocked} de ${total}`,
  empty: 'Sem conquistas',
  locked: 'bloqueada',
  unlocked: 'conquistada',
  errorTitle: 'Não foi possível carregar as conquistas',
  loading: 'Carregando as conquistas',
}

export const gamificationWidget1PtBr = { labels }

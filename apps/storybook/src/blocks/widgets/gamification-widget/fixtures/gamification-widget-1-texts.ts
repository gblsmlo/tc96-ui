import type { GamificationWidget1Labels } from '@tc96/blocks/widgets/gamification-widget/gamification-widget-1'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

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

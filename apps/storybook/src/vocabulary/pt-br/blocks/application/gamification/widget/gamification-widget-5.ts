import { statusLabels } from '../../../../vocabulary.ts'
import type { GamificationWidget5Labels } from '@tc96/blocks/application/gamification/widget/gamification-widget-5'
import { widgetLoadLabels } from '../../widget-load-labels.ts'

const labels: GamificationWidget5Labels = {
  ...widgetLoadLabels,
  done: statusLabels.done,
  empty: 'Sem missões',
  errorTitle: 'Não foi possível carregar as missões',
  loading: 'Carregando as missões',
}

export const gamificationWidget5PtBr = { labels }

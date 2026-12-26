import { statusLabels } from '../../../../config/vocabulary.ts'
import type { GamificationWidget5Labels } from '@tc96/blocks/widgets/gamification-widget/gamification-widget-5'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

const labels: GamificationWidget5Labels = {
  ...widgetLoadLabels,
  done: statusLabels.done,
  empty: 'Sem missões',
  errorTitle: 'Não foi possível carregar as missões',
  loading: 'Carregando as missões',
}

export const gamificationWidget5PtBr = { labels }

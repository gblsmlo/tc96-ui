import type { GamificationWidget3Labels } from '@tc96/blocks/application/gamification/widget/gamification-widget-3'
import { widgetLoadLabels } from '../../widget-load-labels.ts'

const labels: GamificationWidget3Labels = {
  ...widgetLoadLabels,

  errorTitle: 'Não foi possível carregar a pontuação',
  loading: 'Carregando a pontuação',
}

export const gamificationWidget3PtBr = { labels }

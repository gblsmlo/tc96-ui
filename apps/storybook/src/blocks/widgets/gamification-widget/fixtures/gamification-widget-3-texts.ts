import type { GamificationWidget3Labels } from '@tc96/blocks/widgets/gamification-widget/gamification-widget-3'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

const labels: GamificationWidget3Labels = {
  ...widgetLoadLabels,

  errorTitle: 'Não foi possível carregar a pontuação',
  loading: 'Carregando a pontuação',
}

export const gamificationWidget3PtBr = { labels }

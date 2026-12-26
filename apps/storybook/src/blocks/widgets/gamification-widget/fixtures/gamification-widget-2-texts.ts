import type { GamificationWidget2Labels } from '@tc96/blocks/widgets/gamification-widget/gamification-widget-2'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

const labels: GamificationWidget2Labels = {
  ...widgetLoadLabels,
  level: (level) => `Nível ${level}`,
  meter: (nextLevel) => `Progresso para o nível ${nextLevel}`,
  remaining: (remaining, nextLevel) =>
    `Faltam ${remaining} XP para o nível ${nextLevel}.`,
  ring: 'Nível',
  total: (total) => `${total} XP no total`,
  errorTitle: 'Não foi possível carregar o nível',
  loading: 'Carregando o nível',
}

export const gamificationWidget2PtBr = { labels }

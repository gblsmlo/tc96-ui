import type { GamificationWidget4Labels } from '@tc96/blocks/widgets/gamification-widget/gamification-widget-4'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

const labels: GamificationWidget4Labels = {
  ...widgetLoadLabels,
  achievements: 'conquistas',
  level: (level) => `Nível ${level}`,
  meter: (nextLevel) => `Progresso para o nível ${nextLevel}`,
  streak: (days) => (days === 1 ? 'dia seguido' : 'dias seguidos'),
  title: 'Seu progresso',
  errorTitle: 'Não foi possível carregar o progresso',
  loading: 'Carregando o progresso',
}

export const gamificationWidget4PtBr = { labels }

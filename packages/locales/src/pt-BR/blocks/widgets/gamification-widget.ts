import type { GamificationWidget1Labels } from '@tc96/blocks/widgets/gamification-widget/gamification-widget-1'
import type { GamificationWidget2Labels } from '@tc96/blocks/widgets/gamification-widget/gamification-widget-2'
import type { GamificationWidget3Labels } from '@tc96/blocks/widgets/gamification-widget/gamification-widget-3'
import type { GamificationWidget4Labels } from '@tc96/blocks/widgets/gamification-widget/gamification-widget-4'
import { vocabulary } from '../../vocabulary'
import type { GamificationWidget5Labels } from '@tc96/blocks/widgets/gamification-widget/gamification-widget-5'
import type { GamificationWidget6Labels } from '@tc96/blocks/widgets/gamification-widget/gamification-widget-6'

export const gamificationWidget1Labels: GamificationWidget1Labels = {
  count: (unlocked, total) => `${unlocked} de ${total}`,
  empty: 'Sem conquistas',
  locked: 'bloqueada',
  unlocked: 'conquistada',
  errorTitle: 'Não foi possível carregar as conquistas',
  loading: 'Carregando as conquistas',
}

export const gamificationWidget2Labels: GamificationWidget2Labels = {
  level: (level) => `Nível ${level}`,
  meter: (nextLevel) => `Progresso para o nível ${nextLevel}`,
  remaining: (remaining, nextLevel) =>
    `Faltam ${remaining} XP para o nível ${nextLevel}.`,
  ring: 'Nível',
  total: (total) => `${total} XP no total`,
  errorTitle: 'Não foi possível carregar o nível',
  loading: 'Carregando o nível',
}

export const gamificationWidget3Labels: GamificationWidget3Labels = {
  errorTitle: 'Não foi possível carregar a pontuação',
  loading: 'Carregando a pontuação',
}

export const gamificationWidget4Labels: GamificationWidget4Labels = {
  achievements: 'conquistas',
  level: (level) => `Nível ${level}`,
  meter: (nextLevel) => `Progresso para o nível ${nextLevel}`,
  streak: (days) => (days === 1 ? 'dia seguido' : 'dias seguidos'),
  title: 'Seu progresso',
  errorTitle: 'Não foi possível carregar o progresso',
  loading: 'Carregando o progresso',
}

export const gamificationWidget5Labels: GamificationWidget5Labels = {
  done: vocabulary.status.done,
  empty: 'Sem missões',
  errorTitle: 'Não foi possível carregar as missões',
  loading: 'Carregando as missões',
}

export const gamificationWidget6Labels: GamificationWidget6Labels = {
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

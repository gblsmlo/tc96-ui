import { vocabulary } from '../../vocabulary'

export const gamificationWidget1Labels = {
  count: (unlocked: number, total: number) => `${unlocked} de ${total}`,
  empty: 'Sem conquistas',
  locked: 'bloqueada',
  unlocked: 'conquistada',
  errorTitle: 'Não foi possível carregar as conquistas',
  loading: 'Carregando as conquistas',
}

export const gamificationWidget2Labels = {
  level: (level: number) => `Nível ${level}`,
  meter: (nextLevel: number) => `Progresso para o nível ${nextLevel}`,
  remaining: (remaining: string, nextLevel: number) =>
    `Faltam ${remaining} XP para o nível ${nextLevel}.`,
  ring: 'Nível',
  total: (total: string) => `${total} XP no total`,
  errorTitle: 'Não foi possível carregar o nível',
  loading: 'Carregando o nível',
}

export const gamificationWidget3Labels = {
  errorTitle: 'Não foi possível carregar a pontuação',
  loading: 'Carregando a pontuação',
}

export const gamificationWidget4Labels = {
  achievements: 'conquistas',
  level: (level: number) => `Nível ${level}`,
  meter: (nextLevel: number) => `Progresso para o nível ${nextLevel}`,
  streak: (days: number) => (days === 1 ? 'dia seguido' : 'dias seguidos'),
  title: 'Seu progresso',
  errorTitle: 'Não foi possível carregar o progresso',
  loading: 'Carregando o progresso',
}

export const gamificationWidget5Labels = {
  done: vocabulary.status.done,
  empty: 'Sem missões',
  errorTitle: 'Não foi possível carregar as missões',
  loading: 'Carregando as missões',
}

export const gamificationWidget6Labels = {
  active: 'estudou',
  days: (days: number) => (days === 1 ? 'dia seguido' : 'dias seguidos'),
  empty: 'Sem dias registrados',
  inactive: 'sem estudo',
  list: 'Dias de estudo',
  today: 'hoje',
  week: 'Últimos 7 dias',
  errorTitle: 'Não foi possível carregar a sequência',
  loading: 'Carregando a sequência',
}

import type { GamificationWidget4Labels } from './types'

export const defaultGamificationWidget4Labels: GamificationWidget4Labels = {
  achievements: 'achievements',
  errorTitle: 'Could not load the progress',
  level: (level) => `Level ${level}`,
  loading: 'Loading the progress',
  meter: (nextLevel) => `Progress to level ${nextLevel}`,
  streak: (days) => (days === 1 ? 'day in a row' : 'days in a row'),
  title: 'Progress',
}

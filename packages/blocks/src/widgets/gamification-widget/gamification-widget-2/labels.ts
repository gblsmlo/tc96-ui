import type { GamificationWidget2Labels } from './types'

export const defaultGamificationWidget2Labels: GamificationWidget2Labels = {
  errorTitle: 'Could not load the level',
  level: (level) => `Level ${level}`,
  loading: 'Loading the level',
  meter: (nextLevel) => `Progress to level ${nextLevel}`,
  remaining: (remaining, nextLevel) => `${remaining} XP to level ${nextLevel}.`,
  ring: 'Level',
  total: (total) => `${total} XP in total`,
}

import type { GamificationWidget1Labels } from './types'

export const defaultGamificationWidget1Labels: GamificationWidget1Labels = {
  count: (unlocked, total) => `${unlocked} of ${total}`,
  empty: 'No achievements',
  errorTitle: 'Could not load the achievements',
  loading: 'Loading the achievements',
  locked: 'locked',
  unlocked: 'unlocked',
}

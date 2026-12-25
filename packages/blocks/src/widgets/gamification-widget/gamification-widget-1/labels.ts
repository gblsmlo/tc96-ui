import type { GamificationWidget1Labels } from './types'

export const defaultGamificationWidget1Labels: Omit<
  GamificationWidget1Labels,
  'errorDescription' | 'retry'
> = {
  count: (unlocked, total) => `${unlocked} of ${total}`,
  empty: 'No achievements',
  errorTitle: 'Could not load the achievements',
  loading: 'Loading the achievements',
  locked: 'locked',
  unlocked: 'unlocked',
}

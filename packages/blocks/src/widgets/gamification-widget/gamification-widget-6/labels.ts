import type { GamificationWidget6Labels } from './types'

export const defaultGamificationWidget6Labels: Omit<
  GamificationWidget6Labels,
  'errorDescription' | 'retry'
> = {
  active: 'studied',
  days: (days) => (days === 1 ? 'day in a row' : 'days in a row'),
  empty: 'No days yet',
  errorTitle: 'Could not load the streak',
  inactive: 'no study',
  list: 'Study days',
  loading: 'Loading the streak',
  today: 'today',
  week: 'Last 7 days',
}

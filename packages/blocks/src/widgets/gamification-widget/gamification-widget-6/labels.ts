import type { GamificationWidget6Labels } from './types'

export const defaultGamificationWidget6Labels: GamificationWidget6Labels = {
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

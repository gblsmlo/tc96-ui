import type { LegalStats1Labels } from './types'

export const defaultLegalStats1Labels: LegalStats1Labels = {
  arrivedToday: 'today',
  cases: 'Active cases',
  deadlines: (days) =>
    days === 1
      ? 'Deadlines in 1 business day'
      : `Deadlines in ${days} business days`,
  empty: 'No legal data yet',
  errorDescription: 'Check your connection and try again.',
  errorTitle: 'Could not load the legal summary',
  hearings: 'Hearings this week',
  late: () => 'for more than 2 days',
  loading: 'Loading the legal summary',
  nextHearing: 'next one',
  noHearing: 'none scheduled',
  overdue: () => 'overdue',
  publications: 'Publications to handle',
  retry: 'Try again',
  title: 'Legal summary',
  waiting: 'for up to 2 days',
  withNextAction: 'Cases with a next action',
  withoutNextAction: 'without a next action',
}

import type { FinanceWidget17Labels } from './types'

export const defaultFinanceWidget17Labels: Omit<
  FinanceWidget17Labels,
  'errorDescription' | 'retry'
> = {
  against: 'Against',
  buy: 'Buy now',
  covered: 'The free money pays for it and {amount} stays free',
  delay: { one: '{count} month', other: '{count} months' },
  delays: 'delays {goal}',
  drop: 'Drop',
  errorTitle: 'Could not load the decision',
  for: 'For',
  free: 'Free this month',
  loading: 'Loading the decision',
  monthly: 'saving {amount} a month',
  months: { one: '{count} month', other: '{count} months' },
  notVoted: 'Has not voted',
  short: '{amount} above the free money',
  toGoal: 'Turn into a goal',
  votes: 'Votes of the house',
  wait: 'Wait',
  yourVote: 'Your vote',
}

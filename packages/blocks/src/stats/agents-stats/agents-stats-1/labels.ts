import type { AgentsStats1Labels } from './types'

export const defaultAgentsStats1Labels: AgentsStats1Labels = {
  approvals: 'Approvals',
  attention: 'Waiting for you',
  budget: (amount) => `of the ${amount} budget`,
  budgetUsed: 'Budget used',
  cost: 'Cost this month',
  empty: 'No agent activity yet',
  errorDescription: 'Check your connection and try again.',
  errorTitle: 'Could not load the agent summary',
  failed: () => 'failed today',
  loading: 'Loading the agent summary',
  noRuns: 'No runs',
  questions: 'Questions',
  retry: 'Try again',
  running: 'in progress',
  runs: 'Runs today',
  success: 'Success rate',
  title: 'Agent summary',
  waitingSince: (time) => `oldest ${time}`,
}

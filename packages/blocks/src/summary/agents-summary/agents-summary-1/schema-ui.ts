import { defineSummary, type SummaryValue } from '../../shared'

export const agentsSummary1Schema = defineSummary({
  title: 'Agent summary',
  labels: {
    empty: 'No agent activity yet',
    errorDescription: 'Check your connection and try again.',
    errorTitle: 'Could not load the agent summary',
    loading: 'Loading the agent summary',
    retry: 'Try again',
  },
  stats: [
    {
      id: 'attention',
      kind: 'list',
      label: 'Waiting for you',
      icon: 'approval',
      caption: { format: 'relativeTime', label: 'oldest {value}' },
      parts: [
        { id: 'approvals', label: 'Approvals' },
        { id: 'questions', label: 'Questions' },
      ],
    },
    {
      id: 'runs',
      kind: 'trend',
      label: 'Runs today',
      icon: 'run',
      caption: { label: 'in progress' },
    },
    {
      id: 'success',
      kind: 'days',
      label: 'Success rate',
      icon: 'completed',
      format: 'percent',
      noValue: 'No runs',
      caption: { label: 'failed today', alert: true },
    },
    {
      id: 'cost',
      kind: 'progress',
      label: 'Cost this month',
      icon: 'cost',
      format: 'amount',
      caption: { format: 'amount', label: 'of the {value} budget' },
      progressLabel: 'Budget used',
    },
  ],
})

export type AgentsSummary1Schema = typeof agentsSummary1Schema

export type AgentsSummary1Value = SummaryValue<AgentsSummary1Schema>

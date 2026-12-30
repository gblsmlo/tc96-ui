import { defineSummary, type SummaryValue } from '../../shared'

export const crmSummary1Schema = defineSummary({
  title: 'Sales summary',
  labels: {
    empty: 'No sales data yet',
    errorDescription: 'Check your connection and try again.',
    errorTitle: 'Could not load the sales summary',
    loading: 'Loading the sales summary',
    retry: 'Try again',
  },
  stats: [
    {
      id: 'leads',
      kind: 'split',
      label: 'Leads to contact',
      icon: 'lead',
      caption: { label: 'past the response time', alert: true },
      parts: [
        { id: 'onTime', tone: 'neutral' },
        { id: 'late', tone: 'danger' },
      ],
    },
    {
      id: 'followUps',
      kind: 'days',
      label: { one: 'Follow-ups today', other: 'Follow-ups in {count} days' },
      icon: 'call',
      caption: { label: 'overdue', alert: true },
    },
    {
      id: 'pipeline',
      kind: 'trend',
      label: 'Open pipeline',
      icon: 'funnel',
      format: 'amount',
      caption: {
        label: { one: 'stalled deal', other: 'stalled deals' },
        alert: true,
      },
    },
    {
      id: 'won',
      kind: 'progress',
      label: 'Won this month',
      icon: 'trophy',
      format: 'amount',
      caption: { format: 'amount', label: 'of the {value} goal' },
      progressLabel: 'Progress to the goal',
    },
  ],
})

export type CrmSummary1Schema = typeof crmSummary1Schema

export type CrmSummary1Value = SummaryValue<CrmSummary1Schema>

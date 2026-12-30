import { defineSummary, type SummaryValue } from '../../shared'

export const legalSummary1Schema = defineSummary({
  title: 'Legal summary',
  labels: {
    empty: 'No legal data yet',
    errorDescription: 'Check your connection and try again.',
    errorTitle: 'Could not load the legal summary',
    loading: 'Loading the legal summary',
    retry: 'Try again',
  },
  stats: [
    {
      id: 'deadlines',
      kind: 'days',
      label: {
        one: 'Deadlines in 1 business day',
        other: 'Deadlines in {count} business days',
      },
      icon: 'due',
      caption: { label: 'overdue', alert: true },
    },
    {
      id: 'publications',
      kind: 'split',
      label: 'Publications to handle',
      icon: 'publication',
      caption: { label: 'for more than 2 days', alert: true },
      parts: [
        { id: 'arrivedToday', label: 'today', tone: 'light' },
        { id: 'waiting', label: 'for up to 2 days', tone: 'strong' },
        { id: 'late', tone: 'danger' },
      ],
    },
    {
      id: 'hearings',
      kind: 'next',
      label: 'Hearings this week',
      icon: 'calendar',
      caption: {
        format: 'dateTime',
        label: 'next one',
        empty: 'none scheduled',
      },
    },
    {
      id: 'cases',
      kind: 'progress',
      label: 'Active cases',
      icon: 'case',
      caption: { label: 'without a next action', alert: true },
      progressLabel: 'Cases with a next action',
    },
  ],
})

export type LegalSummary1Schema = typeof legalSummary1Schema

export type LegalSummary1Value = SummaryValue<LegalSummary1Schema>

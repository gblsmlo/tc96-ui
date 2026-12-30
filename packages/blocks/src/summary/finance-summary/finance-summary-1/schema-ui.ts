import { defineSummary, type SummaryValue } from '../../shared'

export const financeSummary1Schema = defineSummary({
  title: 'Financial summary',
  labels: {
    empty: 'No financial data yet',
    errorDescription: 'Check your connection and try again.',
    errorTitle: 'Could not load the financial summary',
    loading: 'Loading the financial summary',
    retry: 'Try again',
  },
  stats: [
    {
      id: 'cash',
      kind: 'trend',
      label: 'Cash balance',
      icon: 'wallet',
      format: 'amount',
      caption: { format: 'trend', label: 'this month' },
    },
    {
      id: 'receivables',
      kind: 'split',
      label: 'To receive',
      icon: 'receivable',
      format: 'amount',
      caption: { format: 'amount', label: 'overdue', alert: true },
      parts: [
        { id: 'open', tone: 'neutral' },
        { id: 'overdue', tone: 'danger' },
      ],
    },
    {
      id: 'payables',
      kind: 'days',
      label: { one: 'To pay today', other: 'To pay in {count} days' },
      icon: 'bill',
      format: 'amount',
      caption: { format: 'amount', label: 'today' },
    },
    {
      id: 'result',
      kind: 'compare',
      label: 'Result of the month',
      icon: 'balance',
      format: 'amount',
      signed: true,
      parts: [
        { id: 'income', label: 'In', tone: 'success' },
        { id: 'expenses', label: 'Out', tone: 'solid' },
      ],
    },
  ],
})

export type FinanceSummary1Schema = typeof financeSummary1Schema

export type FinanceSummary1Value = SummaryValue<FinanceSummary1Schema>

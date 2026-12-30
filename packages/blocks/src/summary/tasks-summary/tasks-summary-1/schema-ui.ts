import { defineSummary, type SummaryValue } from '../../shared'

export const tasksSummary1Schema = defineSummary({
  title: 'Task summary',
  labels: {
    empty: 'No tasks yet',
    errorDescription: 'Check your connection and try again.',
    errorTitle: 'Could not load the task summary',
    loading: 'Loading the task summary',
    retry: 'Try again',
  },
  stats: [
    {
      id: 'due',
      kind: 'days',
      label: { one: 'Due today', other: 'Due in {count} days' },
      icon: 'due',
      caption: { label: 'overdue', alert: true },
    },
    {
      id: 'blocked',
      kind: 'split',
      label: 'Blocked tasks',
      icon: 'blocked',
      caption: { label: 'stuck for too long', alert: true },
      parts: [
        { id: 'recent', tone: 'neutral' },
        { id: 'stuck', tone: 'danger' },
      ],
    },
    {
      id: 'open',
      kind: 'progress',
      label: 'Open tasks',
      icon: 'tasks',
      caption: { label: 'without an owner', alert: true },
      progressLabel: 'Tasks with an owner',
    },
    {
      id: 'completed',
      kind: 'trend',
      label: 'Completed this week',
      icon: 'completed',
      caption: { format: 'trend', label: 'from last week' },
    },
  ],
})

export type TasksSummary1Schema = typeof tasksSummary1Schema

export type TasksSummary1Value = SummaryValue<TasksSummary1Schema>

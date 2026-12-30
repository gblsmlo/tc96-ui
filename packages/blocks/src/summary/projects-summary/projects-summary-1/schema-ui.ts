import { defineSummary, type SummaryValue } from '../../shared'

export const projectsSummary1Schema = defineSummary({
  title: 'Project summary',
  labels: {
    empty: 'No projects yet',
    errorDescription: 'Check your connection and try again.',
    errorTitle: 'Could not load the project summary',
    loading: 'Loading the project summary',
    retry: 'Try again',
  },
  stats: [
    {
      id: 'active',
      kind: 'split',
      label: 'Active projects',
      icon: 'project',
      caption: { label: 'off track', alert: true },
      parts: [
        { id: 'onTrack', label: 'on track', tone: 'neutral' },
        { id: 'atRisk', label: 'at risk', tone: 'warning' },
        { id: 'offTrack', tone: 'danger' },
      ],
    },
    {
      id: 'milestones',
      kind: 'next',
      label: 'Milestones this month',
      icon: 'milestone',
      caption: { label: 'overdue', alert: true },
      nextLabel: 'Next',
    },
    {
      id: 'hours',
      kind: 'progress',
      label: 'Hours this month',
      icon: 'hours',
      caption: { label: 'of {value} planned' },
      progressLabel: 'Hours logged of the planned ones',
    },
    {
      id: 'cost',
      kind: 'trend',
      label: 'Cost this month',
      icon: 'cost',
      format: 'amount',
      caption: {
        label: { one: 'project over budget', other: 'projects over budget' },
        alert: true,
      },
    },
  ],
})

export type ProjectsSummary1Schema = typeof projectsSummary1Schema

export type ProjectsSummary1Value = SummaryValue<ProjectsSummary1Schema>

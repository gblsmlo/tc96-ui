import type { LegalDashboard1Labels } from './types'

const joinCounts = (items: { count: string; label: string }[]) =>
  items.map((item) => `${item.label}: ${item.count}`).join('; ')

export const defaultLegalDashboard1Labels: LegalDashboard1Labels = {
  agendaLink: 'Open Calendar',
  appointmentWhen: (day, time) => `${day} · ${time}`,
  appointmentsEmpty: 'No appointments scheduled in your lawsuits.',
  appointmentsTitle: 'Appointments of my lawsuits',
  captureLabel: 'DJEN capture',
  captureStates: {
    running: 'Up to date',
    simulated: 'Simulated',
    stopped: 'Stopped',
  },
  decide: 'Decide',
  deadlinesEmpty: 'No deadlines of yours in progress.',
  deadlinesLink: 'Open Deadlines',
  deadlinesTitle: 'My deadlines',
  description:
    'Upcoming deadlines, publications to decide on and the status of the capture.',
  dueDaysLabel: 'Deadlines due on each of the next business days',
  dueDaysSummary: joinCounts,
  dueDaysTitle: 'Deadlines by day',
  dueDaysTooltip: (day, count) => `${day}: ${count}`,
  dueSoonLabel: 'Due within 5 business days',
  emptyDescription:
    'Deadlines, publications and appointments appear here as soon as they arrive.',
  emptyTitle: 'Nothing pending',
  errorDescription: 'Try again in a moment.',
  errorTitle: 'Could not load.',
  export: 'Export',
  fatalOn: (lawsuitTitle, date) => `${lawsuitTitle} · final ${date}`,
  indicators: 'Indicators',
  loading: 'Loading pending items',
  overdueLabel: 'Overdue deadlines',
  period: 'Period',
  publicationsEmpty:
    'No publications to decide on. New ones arrive with the next capture.',
  publicationsLabel: 'Publications to decide on',
  publicationsLink: 'Open queue',
  publicationsTitle: 'Publications to decide on',
  queuesEmpty: 'No deadline queues.',
  queuesLabel: 'Deadlines in each queue',
  queuesSummary: joinCounts,
  queuesTitle: 'Deadline queues',
  queuesTooltip: (label, count) => `${label}: ${count}`,
  retry: 'Try again',
  title: 'Pending items',
}

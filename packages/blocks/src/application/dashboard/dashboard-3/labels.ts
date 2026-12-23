import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import type { Dashboard3Labels } from './types'

export const defaultDashboard3Labels: Dashboard3Labels = {
  action: 'Resolve',
  actionFor: (action, title) => `${action}: ${title}`,
  columnCoverage: 'Coverage',
  columnMember: 'Team',
  columnRole: 'Role',
  columnShift: 'Shift',
  columnStatus: propertyLabels.status,
  coverageOf: (name) => `Coverage of ${name}`,
  crewTitle: 'Shift team',
  description: 'Who is on shift, what is left to cover and what to do now.',
  emptyDescription: 'Coverage appears here as soon as there are schedules.',
  emptyTitle: 'No schedules registered',
  errorDescription: 'Try again in a moment.',
  errorTitle: 'Could not load the coverage',
  export: 'Export',
  forecastLabel: 'Staff supply and forecast demand throughout the day',
  forecastSeries: 'Forecast',
  forecastSummary: (items) =>
    items
      .map(
        (item) =>
          `${item.label}: supply ${item.supply}, forecast ${item.forecast}`,
      )
      .join('; '),
  forecastTitle: 'Supply and forecast',
  indicators: 'Indicators',
  loading: 'Loading team coverage',
  nextPage: 'Next page',
  noCrew: 'No one on shift',
  noQueue: 'No pending actions',
  pageOf: (page, pageCount) => `Page ${page} of ${pageCount}`,
  pagination: 'Team pagination',
  period: 'Period',
  previousPage: 'Previous page',
  queueTitle: 'Action queue',
  retry: 'Try again',
  search: 'Search person',
  supplySeries: 'Supply',
  title: 'Team coverage',
}

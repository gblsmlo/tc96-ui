import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import type { Dashboard1Labels } from './types'

export const defaultDashboard1Labels: Dashboard1Labels = {
  capacityLabel: 'Capacity used by distribution center',
  capacitySummary: (items) =>
    items
      .map((item) => `${item.label}: ${item.used} of ${item.capacity}`)
      .join('; '),
  capacityTitle: 'Capacity by center',
  capacityTotal: 'Capacity',
  capacityUsed: 'Used',
  columnActions: 'Actions',
  columnDelay: 'Delay',
  columnHub: 'Center',
  columnOrder: 'Order',
  columnReason: 'Reason',
  columnStatus: propertyLabels.status,
  delay: (hours) => `${hours} h`,
  description: 'Stopped orders, where they are and for how long.',
  emptyDescription: 'Exceptions appear here as soon as they are recorded.',
  emptyTitle: 'No shipping exceptions',
  errorDescription: 'Try again in a moment.',
  errorTitle: 'Could not load the exceptions',
  exceptionsTitle: 'Open exceptions',
  export: 'Export',
  filter: 'Filter by status',
  indicators: 'Indicators',
  loading: 'Loading shipping exceptions',
  nextPage: 'Next page',
  noExceptions: 'No exceptions for this filter',
  pageOf: (page, pageCount) => `Page ${page} of ${pageCount}`,
  pagination: 'Exceptions pagination',
  period: 'Period',
  previousPage: 'Previous page',
  reasonsLabel: 'Exceptions by reason',
  reasonsSummary: (items) =>
    items.map((item) => `${item.label}: ${item.value}`).join('; '),
  reasonsTitle: 'Reasons',
  retry: 'Try again',
  rowActionsFor: (order) => `Actions for ${order}`,
  search: 'Search order',
  title: 'Shipping exceptions',
}

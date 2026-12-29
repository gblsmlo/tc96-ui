import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsAccount6Labels } from './types'

export const defaultSettingsAccount6Labels: SettingsAccount6Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the usage',
  loading: 'Loading usage',
  chartLabel: 'Cost per day',
  columnIncluded: 'Included',
  columnName: 'Product',
  columnOnDemand: 'On-demand cost',
  columnQuantity: 'Quantity',
  currentPeriod: (period) => `${period} (current)`,
  description: 'What each product cost in a billing period.',
  downloadCsv: 'Download CSV',
  emptyDescription: 'Usage appears here as soon as a product is used.',
  emptyTitle: 'No usage in this period',
  groupBy: 'Group by',
  period: 'Billing period',
  quantity: (value, unit) => (unit ? `${value} ${unit}` : value),
  resetsOn: (date) => `Resets on ${date}`,
  title: 'Usage',
  total: 'Total cost',
}

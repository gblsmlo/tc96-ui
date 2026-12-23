import { defaultListLoadLabels } from '../shared/labels'
import type { List3Labels } from './types'

export const defaultList3Labels: List3Labels = {
  ...defaultListLoadLabels,
  errorTitle: 'Could not load the transactions',
  loading: 'Loading transactions',
  credit: 'Inflow',
  debit: 'Outflow',
  emptyDescription: 'Transactions appear here when there is activity.',
  emptyTitle: 'No transactions in the period',
  period: 'Period',
  periods: { month: 'Month', week: 'Week', year: 'Year' },
  title: 'Transactions',
}

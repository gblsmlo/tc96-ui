import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defaultWidgetLoadLabels } from '../../shared/labels'
import type { FinanceWidget7Labels } from './types'

export const defaultFinanceWidget7Labels: FinanceWidget7Labels = {
  ...defaultWidgetLoadLabels,
  errorTitle: 'Could not load the assets',
  loading: 'Loading assets',
  columnChange: 'Change',
  columnName: 'Asset',
  columnPrice: 'Price',
  columnStatus: propertyLabels.status,
  emptyDescription: 'No assets to show right now.',
  emptyTitle: 'No assets',
  noResultDescription: 'Try searching for another name.',
  noResultTitle: 'No assets found',
  search: 'Search assets',
  searchPlaceholder: 'Search assets',
  statuses: {
    delayed: 'Delayed',
    halted: 'Halted',
    live: 'Live',
  },
  title: 'Top movers',
}

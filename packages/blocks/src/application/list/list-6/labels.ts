import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defaultListLoadLabels } from '../shared/labels'
import type { List6Labels } from './types'

export const defaultList6Labels: List6Labels = {
  ...defaultListLoadLabels,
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

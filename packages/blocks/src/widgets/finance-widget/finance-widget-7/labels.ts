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
  activeFilters: (count) => `Filter (${count})`,
  clearFilters: 'Clear filters',
  filter: 'Filter',
  noResultDescription: 'Try another status.',
  noResultTitle: 'No assets found',
  statuses: {
    delayed: 'Delayed',
    halted: 'Halted',
    live: 'Live',
  },
  title: 'Top movers',
}

import type { RecordGroupBlockLabels } from './types'

export const defaultRecordGroupBlockLabels: Omit<
  RecordGroupBlockLabels,
  'empty' | 'title'
> = {
  add: 'Add',
  clearFilters: 'Clear filters',
  filter: 'Filter',
  filters: 'Filters',
  loading: 'Loading',
  noMatches: 'Nothing matches the filters',
  sort: 'Sort',
  viewAll: 'View all',
}

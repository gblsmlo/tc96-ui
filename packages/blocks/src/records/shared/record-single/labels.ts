import { viewSettingsLabels } from '@tc96/primitives/lib/vocabulary'
import type { RecordGroupViewLabels } from '@tc96/patterns/record-group/core'
import { defaultRecordGroupActivityLabels } from '../record-group/record-group-activity-labels'
import type { RecordSingleHeadingLabels, RecordSingleLabels } from './types'

export const defaultRecordSingleLabels: RecordSingleLabels = {
  ...defaultRecordGroupActivityLabels,
  attention: 'Now',
  attentionCount: (count) => `${count} pending`,
  errorDescription: 'Try again in a moment.',
  errorTitle: 'Could not load the record',
  loading: 'Loading record',
  properties: 'Properties',
  retry: 'Try again',
  viewAll: 'View all',
}

export const defaultRecordSingleHeadingLabels: RecordSingleHeadingLabels = {
  ...defaultRecordSingleLabels,
  moreActions: 'More actions',
}

export const defaultRecordSingleGroupLabels: RecordGroupViewLabels = {
  add: 'Add',
  clearFilters: viewSettingsLabels.clearFilters,
  empty: 'Nothing here yet',
  filter: 'Filter',
  filters: viewSettingsLabels.filters,
  itemActions: 'Actions',
  itemCheck: 'Complete',
  loading: 'Loading',
  noMatches: 'Nothing matches the filters',
  sort: 'Sort',
  viewAll: 'View all',
}

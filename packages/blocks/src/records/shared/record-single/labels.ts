import { viewSettingsLabels } from '@tc96/primitives/lib/vocabulary'
import type { RecordGroupViewLabels } from '@tc96/patterns/record-group/core'
import type { RecordSingleLabels } from './types'

export const defaultRecordSingleLabels: RecordSingleLabels = {
  attention: 'Now',
  attentionCount: (count) => `${count} pending`,
  comment: 'Comment',
  commentError: 'Could not send it. The text is still here: try again.',
  commentPlaceholder: 'Comment or mention with @',
  commentSubmit: 'Comment',
  errorDescription: 'Try again in a moment.',
  errorTitle: 'Could not load the record',
  loading: 'Loading record',
  mention: 'Mention a person',
  overview: 'Overview',
  properties: 'Properties',
  replyPlaceholder: 'Write a reply',
  replyTo: (name) => `Reply to ${name}`,
  retry: 'Try again',
  viewAll: 'View all',
  views: 'Record pages',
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

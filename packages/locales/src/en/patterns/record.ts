import type { PatternTexts } from '@tc96/patterns/locale/types'

export const recordGroup: PatternTexts['recordGroup'] = {
  add: 'Add',
  clearFilters: 'Clear filters',
  empty: 'Nothing here yet',
  filter: 'Filter',
  filters: 'Filters',
  itemActions: 'Actions',
  itemCheck: 'Complete',
  itemEmpty: 'Nothing here yet',
  loading: 'Loading',
  noMatches: 'Nothing matches the filters',
  sort: 'Sort',
  viewAll: 'View all',
}

export const recordPreview: PatternTexts['recordPreview'] = {
  close: 'Close',
  errorTitle: 'Could not load the record',
  expand: 'Open',
  fallbackTitle: 'Record',
  more: 'More',
  notFoundTitle: 'Record not found',
  retry: 'Try again',
  tabs: 'Sections',
}

export const recordProperties: PatternTexts['recordProperties'] = {
  loadingValue: (label) => `Loading ${label}`,
}

export const recordDialog: PatternTexts['recordDialog'] = {
  issues: {
    future: 'Choose a day up to today.',
    invalid: 'Enter a valid value.',
    pattern: 'The format is not valid.',
    range: 'The value is out of range.',
    required: 'Fill in this field.',
  },
}

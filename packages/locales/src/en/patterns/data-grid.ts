import type { PatternTexts } from '@tc96/patterns/locale/types'

export const dataGrid: PatternTexts['dataGrid'] = {
  addRow: 'Add row',
  checked: 'Checked',
  clearSort: 'Clear sort',
  columnMenu: {
    clearSorting: 'Clear sort',
    getTriggerLabel: (column) => `Options for column ${column}`,
    hide: 'Hide column',
    moveEnd: 'Move right',
    moveStart: 'Move left',
    pinEnd: 'Pin right',
    pinStart: 'Pin left',
    unpin: 'Unpin column',
  },
  densities: {
    comfortable: 'Comfortable',
    compact: 'Compact',
    medium: 'Default',
  },
  density: 'Row height',
  filter: 'Filter',
  filterMenu: {
    clear: 'Clear filters',
    description: 'Fill in one or more fields.',
    filterColumn: (column) => `Filter ${column}`,
    placeholder: (column) => `Search ${column}…`,
    title: 'Filter by',
  },
  pagination: 'Table pagination',
  paginationButtons: {
    first: 'First page',
    last: 'Last page',
    next: 'Next page',
    previous: 'Previous page',
  },
  paginationRange: (first, last, total) =>
    total === 0 ? '0 of 0' : `${first}–${last} of ${total}`,
  search: 'Search…',
  select: 'Select',
  sort: 'Sort',
  sortOption: (column, direction) =>
    `${column}: ${direction === 'asc' ? 'ascending' : 'descending'}`,
  unchecked: 'Not checked',
}

export const dataTable: PatternTexts['dataTable'] = {
  count: 'Count',
  none: 'None',
  sum: 'Sum',
  trigger: 'Calculate',
}

import type { CollectionDensity } from '../../layout-shared/types/density'
import type { DataGridColumnMenuLabels } from '../components/data-grid-column-menu'
import type { DataGridFilterMenuLabels } from '../components/data-grid-filter-menu'
import type { DataGridPaginationButtonLabels } from '../components/data-grid-pagination'

export interface DataGridTexts {
  addRow: string
  checked: string
  clearSort: string
  columnMenu: Required<DataGridColumnMenuLabels>
  densities: Record<CollectionDensity, string>
  density: string
  filter: string
  filterMenu: DataGridFilterMenuLabels
  /** Accessible name of the pagination. */
  pagination: string
  paginationButtons: DataGridPaginationButtonLabels
  paginationRange: (first: number, last: number, total: number) => string
  search: string
  select: string
  sort: string
  sortOption: (column: string, direction: 'asc' | 'desc') => string
  unchecked: string
}

export const defaultDataGridTexts: DataGridTexts = {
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

import type { CollectionDensity } from '../../layout-shared/types/density'
import type { DataGridColumnMenuLabels } from '../components/data-grid-column-menu'
import type { DataGridFilterMenuLabels } from '../components/data-grid-filter-menu'
import type { DataGridPaginationButtonLabels } from '../components/data-grid-pagination'
export { dataGrid as defaultDataGridTexts } from '@tc96/locales/en/patterns/data-grid'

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

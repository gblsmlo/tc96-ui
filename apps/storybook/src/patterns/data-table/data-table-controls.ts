import type { ArgTypes, Meta } from '@storybook/react-vite'
import type { CollectionDensity } from '@tc96/ui/patterns'

type DataTableComponent = typeof import('@tc96/ui/patterns').DataTable

export type DataTableStoryMeta<TArgs> = Omit<Meta<TArgs>, 'component'> & {
  component: DataTableComponent
}

export const dataTableDensities: CollectionDensity[] = [
  'compact',
  'medium',
  'comfortable',
]

export const loadingCells = ['text', 'control'] as const

export type LoadingCellName = (typeof loadingCells)[number]

export interface DataTableControls {
  bordered: boolean
  density: CollectionDensity
  description: boolean
  empty: boolean
  emptyMessage: string
  footer: boolean
  loading: boolean
  loadingCell: LoadingCellName
  loadingLines: 1 | 2
  pagination: boolean
  resizable: boolean
  rowClick: boolean
  selectedRow: boolean
  selection: boolean
}

export const dataTableControlArgs: DataTableControls = {
  bordered: true,
  density: 'medium',
  description: false,
  empty: false,
  emptyMessage: 'Nenhum item para exibir.',
  footer: false,
  loading: false,
  loadingCell: 'text',
  loadingLines: 1,
  pagination: false,
  resizable: false,
  rowClick: true,
  selectedRow: false,
  selection: true,
}

export const dataTableControlArgTypes: Partial<ArgTypes<DataTableControls>> = {
  bordered: {
    control: 'boolean',
    description: 'The `bordered` of `DataTable`: the frame around the table.',
  },
  density: {
    control: 'inline-radio',
    description: 'The `density` of `DataTable`, the row height.',
    options: dataTableDensities,
  },
  description: {
    control: 'boolean',
    description:
      'Adds a `DataTableDescription` under each title, a second line that grows the row past the density height.',
  },
  empty: {
    control: 'boolean',
    description: 'Passes no rows, so the body shows `emptyMessage`.',
  },
  emptyMessage: {
    control: 'text',
    description:
      'The `emptyMessage` of `DataTable`, shown when there are no rows.',
  },
  footer: {
    control: 'boolean',
    description:
      'Gives Item and Horas `meta.aggregations`, which adds the footer with a count and a sum.',
  },
  loading: {
    control: 'boolean',
    description:
      'The `loading` of `DataTable`: skeleton rows replace the rows.',
  },
  loadingCell: {
    control: 'inline-radio',
    description: 'The `cell` of `loadingAnatomy`; acts only while `loading`.',
    options: loadingCells,
  },
  loadingLines: {
    control: 'inline-radio',
    description: 'The `lines` of `loadingAnatomy`; acts only while `loading`.',
    options: [1, 2],
  },
  pagination: {
    control: 'boolean',
    description:
      'Passes `enablePagination` with five rows a page and adds a `DataGridPagination` below the table.',
  },
  resizable: {
    control: 'boolean',
    description:
      'Passes `enableColumnResizing` to `useDataTable`: a resize handle in each header.',
  },
  rowClick: {
    control: 'boolean',
    description:
      'Passes `onRowOpen` and `getRowOpenLabel`, which turn every row into a button.',
  },
  selectedRow: {
    control: 'boolean',
    description: 'Selects the second row through the table state.',
  },
  selection: {
    control: 'boolean',
    description:
      'Adds a first column of checkboxes and passes `enableRowSelection`.',
  },
}

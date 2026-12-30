import {
  ArchiveIcon,
  PaperPlaneRightIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import {
  ActionBar,
  createSelectColumn,
  DataGrid,
  DataGridCell,
  DataGridColumnsSubmenu,
  DataGridConditionFilters,
  DataGridDensitySubmenu,
  DataGridExpandToggle,
  DataGridFilterMenu,
  DataGridPagination,
  type DataGridProps,
  DataGridSearch,
  DataGridSelectionSummary,
  DataGridSortSubmenu,
  useDataGrid,
} from '@tc96/patterns'
import { type ComponentType, useState } from 'react'
import preview from '../../../.storybook/preview'
import { actionBarPtBr } from '../action-bar/fixtures/action-bar-texts.ts'
import {
  DataGridCanvas,
  dataGridControls,
  GRID_PAGE_SIZE,
  type GridItem,
  gridItems,
  itemColumns,
} from './data-grid-fixtures.tsx'
import {
  dataGridPtBr,
  dataGridSelectColumnPtBr,
} from './fixtures/data-grid-texts.ts'

const meta = preview.meta({
  args: {
    'aria-label': 'Itens da coleção',
    columnMenuLabels: dataGridPtBr.columnMenuLabels,
    emptyMessage: 'Nenhum item para exibir.',
    loadingAnatomy: { cell: 'control' },
    loadingLabel: dataGridPtBr.loadingLabel,
    paginationLabels: dataGridPtBr.paginationLabels,
  },
  component: DataGrid<GridItem> as ComponentType<
    Omit<DataGridProps<GridItem>, 'table'>
  >,
  decorators: [DataGridCanvas],
  parameters: {
    controls: dataGridControls,
  },
  render: function Render(args) {
    const [records, setRecords] = useState([...gridItems])
    const { table } = useDataGrid<GridItem>({
      columns,
      data: records,
      enablePagination: true,
      enableRowSelection: true,
      getRowId: (record) => record.id,
      onCellValueChange: ({ columnId, rowId, value }) =>
        setRecords((current) =>
          current.map((record) =>
            record.id === rowId ? { ...record, [columnId]: value } : record,
          ),
        ),
      pageSize: GRID_PAGE_SIZE,
    })
    return (
      <DataGrid
        {...args}
        selectionActions={(selection) => <SelectionBar {...selection} />}
        table={table}
      />
    )
  },
  subcomponents: {
    DataGridCell,
    DataGridColumnsSubmenu,
    DataGridConditionFilters,
    DataGridDensitySubmenu,
    DataGridExpandToggle,
    DataGridFilterMenu,
    DataGridPagination,
    DataGridSearch,
    DataGridSelectionSummary,
    DataGridSortSubmenu,
  },
  tags: ['autodocs'],
  title: 'Patterns/DataGrid',
})

const columns = [
  createSelectColumn<GridItem>(dataGridSelectColumnPtBr),
  ...itemColumns,
]

function SelectionBar({
  clearSelection,
  selectedCount,
  selectedRows,
}: Readonly<{
  clearSelection: () => void
  selectedCount: number
  selectedRows: readonly GridItem[]
}>) {
  return (
    <ActionBar
      actions={[
        {
          items: [
            {
              icon: <PaperPlaneRightIcon aria-hidden="true" />,
              label: 'Enviar',
              onSelect: () => undefined,
              variant: 'primary',
            },
            {
              icon: <ArchiveIcon aria-hidden="true" />,
              label: 'Arquivar',
              onSelect: () => undefined,
            },
          ],
        },
        {
          items: [
            {
              label: 'Mais opções',
              submenu: [
                {
                  items: [
                    { label: 'Duplicar', onSelect: () => undefined },
                    { label: 'Mover para…', onSelect: () => undefined },
                  ],
                  label: 'Organizar',
                },
                {
                  items: [
                    {
                      icon: <TrashIcon aria-hidden="true" />,
                      label: 'Excluir',
                      onSelect: () => undefined,
                      variant: 'destructive',
                    },
                  ],
                },
              ],
            },
          ],
        },
      ]}
      clearSelectionLabel={actionBarPtBr.clearSelectionLabel}
      formatSelection={actionBarPtBr.formatSelection}
      label={actionBarPtBr.label}
      moveLabel={actionBarPtBr.moveLabel}
      onClearSelection={clearSelection}
      selectedCount={selectedCount}
      selectedRows={selectedRows}
    />
  )
}

export const Default = meta.story()

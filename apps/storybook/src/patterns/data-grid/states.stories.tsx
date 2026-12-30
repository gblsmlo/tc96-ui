import {
  ArchiveIcon,
  PaperPlaneRightIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import {
  ActionBar,
  createSelectColumn,
  DataGrid,
  type DataGridColumnDef,
  type DataGridProps,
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
  type InventoryRecord,
  inventoryRecords,
  PRICE_NEGATIVE_MESSAGE,
  SKU_REQUIRED_MESSAGE,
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
  tags: ['!autodocs'],
  title: 'Patterns/DataGrid/States',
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

/** The rows are on their way; the user already reads the columns. */
export const Loading = meta.story({ args: { loading: true } })

const noItems: GridItem[] = []

/** There is no row to edit; the message says so. */
export const Empty = meta.story({
  render: function Render(args) {
    const { table } = useDataGrid<GridItem>({
      columns,
      data: noItems,
      enablePagination: true,
      enableRowSelection: true,
      getRowId: (record) => record.id,
      pageSize: GRID_PAGE_SIZE,
    })
    return <DataGrid {...args} table={table} />
  },
})

/** One row is marked; the user can act on it or clear the mark. */
export const SelectedRow = meta.story({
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
      tableOptions: { initialState: { rowSelection: { 'item-2': true } } },
    })
    return (
      <DataGrid
        {...args}
        selectionActions={(selection) => <SelectionBar {...selection} />}
        table={table}
      />
    )
  },
})

const serverErrors: Record<string, string> = {
  'INV-2:sku': 'O SKU já está em uso.',
}

const inventoryColumns: DataGridColumnDef<InventoryRecord>[] = [
  {
    accessorKey: 'name',
    header: 'Produto',
    meta: { label: 'Produto', type: 'title' },
    size: 220,
  },
  {
    accessorKey: 'sku',
    header: 'SKU',
    meta: {
      editable: true,
      getCellError: (row, columnId) => serverErrors[`${row.id}:${columnId}`],
      label: 'SKU',
      validate: (value) =>
        value.trim() === '' ? SKU_REQUIRED_MESSAGE : undefined,
    },
    size: 140,
  },
  {
    accessorKey: 'price',
    header: 'Preço',
    meta: {
      align: 'end',
      editable: true,
      label: 'Preço',
      validate: (value) =>
        Number(value) < 0 ? PRICE_NEGATIVE_MESSAGE : undefined,
      variant: 'number',
    },
    size: 160,
  },
]

/** The server refused the value of one cell; the user has to correct it. */
export const InvalidCell = meta.story({
  parameters: { controls: { disable: true } },
  render: function Render() {
    const [records, setRecords] = useState([...inventoryRecords])
    const { table } = useDataGrid<InventoryRecord>({
      columns: inventoryColumns,
      data: records,
      getRowId: (record) => record.id,
      onCellValueChange: ({ columnId, rowId, value }) =>
        setRecords((current) =>
          current.map((record) =>
            record.id === rowId
              ? {
                  ...record,
                  [columnId]: columnId === 'price' ? Number(value) : value,
                }
              : record,
          ),
        ),
    })
    return (
      <DataGrid
        aria-label="Estoque"
        columnMenuLabels={dataGridPtBr.columnMenuLabels}
        fillColumn={false}
        table={table}
      />
    )
  },
})

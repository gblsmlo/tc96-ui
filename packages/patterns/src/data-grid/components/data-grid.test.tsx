import { describe, expect, test } from 'bun:test'
import { JSDOM } from 'jsdom'
import type { ReactElement } from 'react'
import { renderToString } from 'react-dom/server'
import { type UseDataGridOptions, useDataGrid } from '../hooks/use-data-grid'
import { createSelectColumn } from '../lib/create-select-column'
import { DataGrid, type DataGridProps } from './data-grid'
import { DataGridExpandToggle } from './data-grid-expand-toggle'
import { DataGridPagination, type PaginatedTable } from './data-grid-pagination'
import { createRowDragColumn } from './data-grid-row-drag-handle'

interface Account {
  arr: number
  children?: Account[]
  id: string
  name: string
  region: string
}

const accounts: Account[] = [
  {
    arr: 120,
    children: [{ arr: 20, id: 'a1x', name: 'Atlas Labs', region: 'Americas' }],
    id: 'a1',
    name: 'Atlas',
    region: 'Americas',
  },
  { arr: 80, id: 'a2', name: 'Borealis', region: 'Americas' },
  { arr: 45, id: 'a3', name: 'Cirrus', region: 'Americas' },
  { arr: 200, id: 'a4', name: 'Delta', region: 'Europe' },
]

const columns: UseDataGridOptions<Account>['columns'] = [
  { accessorKey: 'name', header: 'Account' },
  { accessorKey: 'arr', header: 'ARR' },
]

const draw = (element: ReactElement): HTMLElement =>
  new JSDOM(renderToString(element)).window.document.body

function Grid({
  options,
  props,
}: {
  options?: Partial<UseDataGridOptions<Account>>
  props?: Partial<DataGridProps<Account>>
}) {
  const { table } = useDataGrid<Account>({
    columns,
    data: accounts,
    getRowId: (account) => account.id,
    ...options,
  })
  return <DataGrid<Account> aria-label="Accounts" table={table} {...props} />
}

const drawGrid = (
  props?: Partial<DataGridProps<Account>>,
  options?: Partial<UseDataGridOptions<Account>>,
) => {
  const body = draw(<Grid options={options} props={props} />)
  const grid = body.querySelector<HTMLElement>('[aria-label="Accounts"]')
  if (!grid) throw new Error('The grid was not drawn.')
  return grid
}

const slots = (root: HTMLElement, name: string) => [
  ...root.querySelectorAll<HTMLElement>(`[data-slot="${name}"]`),
]

const attributes = (elements: Element[], name: string) =>
  elements.map((element) => element.getAttribute(name))

describe('the status of the rows', () => {
  test('each loading row is announced and the grid is busy', () => {
    const grid = drawGrid({
      loading: true,
      loadingCount: 2,
      loadingLabel: 'Loading account',
    })
    const statuses = [...grid.querySelectorAll('output')]

    expect(grid.getAttribute('aria-busy')).toBe('true')
    expect(statuses.map((status) => status.textContent)).toEqual([
      'Loading account',
      'Loading account',
    ])
    expect(attributes(statuses, 'aria-busy')).toEqual(['true', 'true'])
    expect(slots(grid, 'data-grid-row')).toHaveLength(0)
  })

  test('the next rows load after the ones there and count as rows', () => {
    const grid = drawGrid({ loadingMore: true, showPagination: false })
    const more = [...grid.querySelectorAll('[data-loading-more="true"]')]

    expect(slots(grid, 'data-grid-row')).toHaveLength(4)
    expect(attributes(more, 'aria-rowindex')).toEqual(['6', '7', '8'])
    expect(grid.getAttribute('aria-rowcount')).toBe('8')
    expect(grid.getAttribute('aria-busy')).toBe('true')
  })

  test('an empty grid says so in one row and still takes the focus', () => {
    const grid = drawGrid(
      { emptyMessage: 'No accounts', showPagination: false },
      { data: [] },
    )
    const cells = [...grid.querySelectorAll('[role="gridcell"]')]

    expect(cells.map((cell) => cell.textContent)).toEqual(['No accounts'])
    expect(grid.getAttribute('aria-rowcount')).toBe('2')
    expect(grid.getAttribute('tabindex')).toBe('0')
    expect(grid.hasAttribute('aria-busy')).toBe(false)
  })
})

describe('rows that hold rows', () => {
  const tree: Partial<UseDataGridOptions<Account>> = {
    columns: [
      {
        accessorKey: 'name',
        cell: ({ row }) => (
          <DataGridExpandToggle
            getLabel={(current) => `Expand ${current.original.name}`}
            row={row}
          >
            {row.original.name}
          </DataGridExpandToggle>
        ),
        header: 'Account',
      },
    ],
    getSubRows: (account) => account.children,
  }

  test('expanding makes a treegrid, and only a parent says it can expand', () => {
    const grid = drawGrid({}, { ...tree, enableExpanding: true })
    const rows = slots(grid, 'data-grid-row')

    expect(grid.getAttribute('role')).toBe('treegrid')
    expect(attributes(rows, 'aria-level')).toEqual(['1', '1', '1', '1'])
    expect(attributes(rows, 'aria-expanded')).toEqual([
      'false',
      null,
      null,
      null,
    ])
  })

  test('without expanding it stays a grid with no levels', () => {
    const grid = drawGrid({}, { ...tree, enableExpanding: false })
    const rows = slots(grid, 'data-grid-row')

    expect(grid.getAttribute('role')).toBe('grid')
    expect(attributes(rows, 'aria-level')).toEqual([null, null, null, null])
    expect(attributes(rows, 'aria-expanded')).toEqual([null, null, null, null])
  })
})

describe('group rows', () => {
  const withSelection: Partial<UseDataGridOptions<Account>> = {
    columns: [createSelectColumn<Account>(), ...columns],
    enableRowSelection: true,
  }
  const grouped: Partial<DataGridProps<Account>> = {
    getRowGroup: (account) => account.region,
    renderGroupCell: ({ column, rows }) =>
      column.id === 'arr'
        ? rows.reduce((total, row) => total + row.original.arr, 0)
        : null,
  }

  test('a group row has a cell per column, with its name and count in the first one', () => {
    const [americas, europe] = slots(
      drawGrid(grouped, withSelection),
      'data-grid-group-row',
    )
    const cells = slots(americas as HTMLElement, 'data-grid-group-cell')

    expect(attributes(cells, 'aria-colindex')).toEqual(['1', '2', '3'])
    expect(cells[0]?.querySelector('button')?.getAttribute('aria-label')).toBe(
      'Collapse Americas',
    )
    expect(cells[1]?.textContent).toContain('Americas')
    expect(cells[1]?.textContent).toContain('3')
    expect(cells[2]?.textContent).toBe('245')
    expect(
      slots(europe as HTMLElement, 'data-grid-group-cell')[2]?.textContent,
    ).toBe('200')
  })

  test('a group row counts only the rows of the page', () => {
    const [americas] = slots(
      drawGrid(grouped, {
        ...withSelection,
        enablePagination: true,
        pageSize: 2,
      }),
      'data-grid-group-row',
    )
    const cells = slots(americas as HTMLElement, 'data-grid-group-cell')

    expect(cells[1]?.textContent).toContain('2')
    expect(cells[2]?.textContent).toBe('200')
  })

  test('without renderGroupCell a group row is one cell', () => {
    const [americas] = slots(
      drawGrid({ getRowGroup: grouped.getRowGroup }, withSelection),
      'data-grid-group-row',
    )

    expect(americas?.querySelectorAll('[role="gridcell"]')).toHaveLength(1)
  })
})

describe('row drag handles', () => {
  const draggable: Partial<UseDataGridOptions<Account>> = {
    columns: [
      createRowDragColumn<Account>({
        getHandleLabel: (account) => `Move ${account.name}`,
      }),
      ...columns,
    ],
  }
  const onRowMove = () => undefined
  const handles = (
    props: Partial<DataGridProps<Account>>,
    options?: Partial<UseDataGridOptions<Account>>,
  ) =>
    slots(
      drawGrid(props, { ...draggable, ...options }),
      'data-grid-row-drag-handle',
    )
  const disabled = (elements: HTMLElement[]) =>
    elements.map((element) => element.hasAttribute('disabled'))

  test('each row has a handle with the name the consumer gives', () => {
    const elements = handles({ onRowMove })

    expect(attributes(elements, 'aria-label')).toEqual([
      'Move Atlas',
      'Move Borealis',
      'Move Cirrus',
      'Move Delta',
    ])
    expect(disabled(elements)).toEqual([false, false, false, false])
  })

  test('handles are disabled without a move handler, while sorted and while grouped', () => {
    const everyOne = [true, true, true, true]

    expect(disabled(handles({}))).toEqual(everyOne)
    expect(
      disabled(
        handles(
          { onRowMove },
          {
            tableOptions: {
              initialState: { sorting: [{ desc: false, id: 'name' }] },
            },
          },
        ),
      ),
    ).toEqual(everyOne)
    expect(
      disabled(
        handles({ getRowGroup: (account) => account.region, onRowMove }),
      ),
    ).toEqual(everyOne)
  })
})

test('a cell with an outside error is invalid and points to its message', () => {
  const grid = drawGrid(
    {},
    {
      columns: [
        {
          accessorKey: 'name',
          header: 'Account',
          meta: {
            editable: true,
            getCellError: (row) =>
              row.id === 'a2' ? 'This name is taken.' : undefined,
            label: 'Account',
          },
        },
      ],
      onCellValueChange: () => undefined,
    },
  )
  const invalid = [...grid.querySelectorAll('[aria-invalid="true"]')]
  const message = invalid[0]?.getAttribute('aria-describedby')

  expect(invalid).toHaveLength(1)
  expect(grid.querySelector(`[id="${message}"]`)?.textContent).toBe(
    'This name is taken.',
  )
})

describe('DataGridPagination', () => {
  const tableOf = (withPageSize: boolean): PaginatedTable => ({
    getPageCount: () => 3,
    getRowCount: () => 12,
    setPageIndex: () => undefined,
    ...(withPageSize ? { setPageSize: () => undefined } : {}),
    store: { state: { pagination: { pageIndex: 0, pageSize: 5 } } },
  })
  const pageSizes = { pageSizeLabel: 'Rows per page', pageSizeOptions: [5, 10] }
  const pageSizeSelectors = (element: ReactElement) =>
    draw(element).querySelectorAll('[role="combobox"]').length

  test('the page size selector needs the options and a table that takes a size', () => {
    expect(
      pageSizeSelectors(
        <DataGridPagination {...pageSizes} table={tableOf(true)} />,
      ),
    ).toBe(1)
    expect(
      pageSizeSelectors(
        <DataGridPagination {...pageSizes} table={tableOf(false)} />,
      ),
    ).toBe(0)
    expect(
      pageSizeSelectors(
        <DataGridPagination
          pageSizeLabel="Rows per page"
          table={tableOf(true)}
        />,
      ),
    ).toBe(0)
  })

  const pageButtons = (loading: boolean) =>
    [
      ...draw(
        <DataGridPagination loading={loading} table={tableOf(false)} />,
      ).querySelectorAll('button'),
    ].map((button) => button.hasAttribute('disabled'))

  test('the first page has no way back, and loading stops every button', () => {
    expect(pageButtons(false)).toEqual([true, true, false, false])
    expect(pageButtons(true)).toEqual([true, true, true, true])
  })
})

test('a value the column maps to a status is a StatusBadge, any other a Badge', () => {
  for (const editable of [false, true]) {
    const grid = drawGrid(undefined, {
      columns: [
        { accessorKey: 'name', header: 'Account' },
        {
          accessorKey: 'region',
          header: 'Region',
          meta: {
            editable,
            options: [
              { label: 'Americas', value: 'Americas' },
              { label: 'Europe', value: 'Europe' },
            ],
            statusTypes: { Europe: 'success' },
            variant: editable ? 'select' : 'badge',
          },
        },
      ],
      onCellValueChange: () => {},
    })
    const badges = editable
      ? [...grid.querySelectorAll('[data-grid-select-trigger]')]
      : slots(grid, 'badge')

    expect(attributes(badges, 'data-status')).toEqual([
      null,
      null,
      null,
      'success',
    ])
    expect(badges.map((badge) => badge.textContent)).toEqual([
      'Americas',
      'Americas',
      'Americas',
      'Europe',
    ])
  }
})

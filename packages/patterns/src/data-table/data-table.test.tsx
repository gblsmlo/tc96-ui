import { describe, expect, test } from 'bun:test'
import { JSDOM } from 'jsdom'
import { renderToString } from 'react-dom/server'
import { DataTable, type DataTableProps } from './data-table'
import { DataTableExpandToggle } from './data-table-expand-toggle'
import { createDataTableRowDragColumn } from './data-table-row-drag-column'
import { type UseDataTableOptions, useDataTable } from './use-data-table'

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

const columns: UseDataTableOptions<Account>['columns'] = [
  { accessorKey: 'name', header: 'Account' },
  { accessorKey: 'arr', header: 'ARR' },
]

const regionOf = (account: Account) => account.region

function Accounts({
  options,
  props,
}: {
  options?: Partial<UseDataTableOptions<Account>>
  props?: Partial<DataTableProps<Account>>
}) {
  const { table } = useDataTable<Account>({
    columns,
    data: accounts,
    getRowId: (account) => account.id,
    ...options,
  })
  return <DataTable<Account> aria-label="Accounts" table={table} {...props} />
}

const drawTable = (
  props?: Partial<DataTableProps<Account>>,
  options?: Partial<UseDataTableOptions<Account>>,
): HTMLTableElement => {
  const { document } = new JSDOM(
    renderToString(<Accounts options={options} props={props} />),
  ).window
  const table: HTMLTableElement | null = document.querySelector(
    'table[aria-label="Accounts"]',
  )
  if (!table) throw new Error('The table was not drawn.')
  return table
}

const bodyRows = (table: HTMLTableElement) => [
  ...table.querySelectorAll<HTMLTableRowElement>('tbody tr'),
]

const firstCells = (rows: Iterable<HTMLTableRowElement>) =>
  [...rows].map((row) => row.cells[0]?.textContent)

describe('the status of the rows', () => {
  test('each loading row is announced and the table is busy', () => {
    const table = drawTable({
      loading: true,
      loadingCount: 2,
      loadingLabel: 'Loading account',
    })

    expect(table.getAttribute('aria-busy')).toBe('true')
    expect(
      bodyRows(table).map((row) => row.querySelector('output')?.textContent),
    ).toEqual(['Loading account', 'Loading account'])
  })

  test('loading more adds announced rows after the ones there', () => {
    const table = drawTable({ loadingMore: true, loadingMoreRowCount: 2 })

    expect(table.getAttribute('aria-busy')).toBe('true')
    expect(
      bodyRows(table).map((row) => row.querySelector('output') !== null),
    ).toEqual([false, false, false, false, true, true])
  })

  test('the empty message is one cell over every column', () => {
    const rows = bodyRows(
      drawTable({ emptyMessage: 'No account yet.' }, { data: [] }),
    )

    expect(rows).toHaveLength(1)
    expect(rows[0]?.textContent).toBe('No account yet.')
    expect(rows[0]?.cells[0]?.colSpan).toBe(2)
  })
})

test('the footer adds up every page, not only the one shown', () => {
  const table = drawTable(
    { defaultAggregations: { arr: 'sum' } },
    {
      columns: [
        { accessorKey: 'name', header: 'Account' },
        {
          accessorKey: 'arr',
          header: 'ARR',
          meta: { aggregations: ['count', 'sum'], label: 'ARR' },
        },
      ],
      enablePagination: true,
      pageSize: 2,
    },
  )

  expect(bodyRows(table)).toHaveLength(2)
  expect(table.tFoot?.textContent).toContain('445')
})

describe('rows with rows of their own', () => {
  const tree: Partial<UseDataTableOptions<Account>> = {
    columns: [
      {
        accessorKey: 'name',
        cell: ({ row }) => (
          <DataTableExpandToggle
            getLabel={(current, expanded) =>
              `${expanded ? 'Hide' : 'Show'} the accounts of ${current.original.name}`
            }
            row={row}
          >
            {row.original.name}
          </DataTableExpandToggle>
        ),
        header: 'Account',
      },
    ],
    enableExpanding: true,
    expanded: { a1: true },
    getSubRows: (account) => account.children,
  }

  test('the toggle carries the state, since a table row cannot', () => {
    const table = drawTable({}, tree)
    const toggle = table.querySelector('button[aria-expanded]')

    expect(toggle?.getAttribute('aria-expanded')).toBe('true')
    expect(toggle?.getAttribute('aria-label')).toBe(
      'Hide the accounts of Atlas',
    )
    expect(table.hasAttribute('role')).toBe(false)
    expect(
      table.querySelectorAll('tr[aria-expanded], tr[aria-level]'),
    ).toHaveLength(0)
  })

  test('a page counts the top rows only', () => {
    const table = drawTable(
      {},
      { ...tree, enablePagination: true, pageSize: 2 },
    )

    expect(firstCells(bodyRows(table))).toEqual([
      'Atlas',
      'Atlas Labs',
      'Borealis',
    ])
  })
})

describe('groups', () => {
  test('each run of equal values is a body of its own, named with its count', () => {
    const [americas, europe] = drawTable({ getRowGroup: regionOf }).tBodies

    expect(americas?.querySelector('th[scope="rowgroup"]')?.textContent).toBe(
      'Americas3',
    )
    expect(firstCells(americas?.rows ?? []).slice(1)).toEqual([
      'Atlas',
      'Borealis',
      'Cirrus',
    ])
    expect(europe?.querySelector('th[scope="rowgroup"]')?.textContent).toBe(
      'Europe1',
    )
    expect(firstCells(europe?.rows ?? []).slice(1)).toEqual(['Delta'])
  })

  test('renderGroupCell receives the rows of its group', () => {
    const table = drawTable({
      getRowGroup: regionOf,
      renderGroupCell: ({ rows }) =>
        rows.reduce((total, row) => total + row.original.arr, 0),
    })

    expect(
      [...table.querySelectorAll('[data-slot="data-table-group-cell"]')].map(
        (cell) => cell.textContent,
      ),
    ).toEqual(['245', '200'])
  })
})

test('the drag handles are disabled while the rows are sorted or grouped', () => {
  const disabledHandles = (
    props: Partial<DataTableProps<Account>>,
    options?: Partial<UseDataTableOptions<Account>>,
  ) =>
    [
      ...drawTable(
        { onRowMove: () => undefined, ...props },
        {
          columns: [
            createDataTableRowDragColumn<Account>({
              getHandleLabel: (account) => `Move ${account.name}`,
            }),
            ...columns,
          ],
          ...options,
        },
      ).querySelectorAll('[data-slot="data-table-row-drag-handle"]'),
    ].map((handle) => handle.hasAttribute('disabled'))
  const everyOne = [true, true, true, true]

  expect(disabledHandles({})).toEqual([false, false, false, false])
  expect(
    disabledHandles(
      {},
      {
        tableOptions: {
          initialState: { sorting: [{ desc: false, id: 'name' }] },
        },
      },
    ),
  ).toEqual(everyOne)
  expect(disabledHandles({ getRowGroup: regionOf })).toEqual(everyOne)
})

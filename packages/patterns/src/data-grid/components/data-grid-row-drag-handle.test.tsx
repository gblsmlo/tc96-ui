import { afterEach, expect, test } from 'bun:test'

await import('../../kanban/test/dom')

const { cleanup, render, screen, waitFor } =
  await import('@testing-library/react')
const { rowDrag } = await import('../../layout-shared/components/row-drag-part')
const { useDataGrid } = await import('../hooks/use-data-grid')
const { DataGrid } = await import('./data-grid')
const { createDataGridRowDragColumn } =
  await import('./data-grid-row-drag-handle')

afterEach(cleanup)

interface Account {
  readonly name: string
  readonly region: string
}

const accounts: Account[] = [
  { name: 'Atlas', region: 'Americas' },
  { name: 'Borealis', region: 'Europe' },
]

const columns = [
  createDataGridRowDragColumn<Account>({
    getHandleLabel: ({ name }) => `Move ${name}`,
  }),
  { accessorKey: 'name', header: 'Name' },
]

function Accounts({
  grouped = false,
  movable = true,
  sorted = false,
}: Readonly<{ grouped?: boolean; movable?: boolean; sorted?: boolean }>) {
  const { table } = useDataGrid<Account>({
    columns,
    data: accounts,
    getRowId: ({ name }) => name,
    ...(sorted
      ? { sorting: [{ desc: false, id: 'name' }], onSortingChange: () => {} }
      : {}),
  })
  return (
    <DataGrid
      {...(grouped ? { getRowGroup: ({ region }: Account) => region } : {})}
      {...(movable ? { onRowMove: () => {} } : {})}
      table={table}
    />
  )
}

const enabledHandles = () =>
  screen
    .getAllByRole<HTMLButtonElement>('button', { name: /^Move / })
    .filter((handle) => !handle.disabled)
    .map((handle) => handle.getAttribute('aria-label'))

test('the handles are named by the consumer and work once the drag code is here', async () => {
  render(<Accounts />)

  expect(screen.getByRole('button', { name: 'Move Atlas' })).toBeDefined()
  await waitFor(() =>
    expect(enabledHandles()).toEqual(['Move Atlas', 'Move Borealis']),
  )
})

test.each([
  ['without a move handler', { movable: false }],
  ['while sorted', { sorted: true }],
  ['while grouped', { grouped: true }],
])('the handles stay disabled %s', async (_reason, props) => {
  rowDrag.request()
  await waitFor(() => expect(rowDrag.getSnapshot()).not.toBeNull())
  render(<Accounts {...props} />)

  expect(enabledHandles()).toEqual([])
})

import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')

const { FulfillmentDashboard1 } = await import('./fulfillment-dashboard-1')

afterEach(cleanup)

const none = {
  capacity: [],
  exceptions: [],
  filter: 'all',
  filterOptions: [{ count: 1, label: 'All', value: 'all' }],
  kpis: [],
  onFilterChange: mock(),
}

const exceptions = [
  {
    delayHours: 26,
    hub: 'Austin',
    id: 'e1',
    order: 'ORD-1',
    reason: 'Incomplete address',
    status: { label: 'Open' },
  },
]

test('a number that should go down reads a fall as good and a rise as bad', () => {
  const { container } = render(
    <FulfillmentDashboard1
      {...none}
      kpis={[
        {
          delta: -0.08,
          id: 'open',
          label: 'Open',
          lowerIsBetter: true,
          value: 128,
        },
        {
          delta: 0.12,
          id: 'late',
          label: 'Late',
          lowerIsBetter: true,
          value: 42,
        },
        {
          delta: 0.012,
          format: 'percent',
          id: 'sla',
          label: 'On time',
          value: 0.943,
        },
      ]}
    />,
  )
  const change = (id: string) => {
    const badge = container.querySelector(
      `[data-kpi="${id}"] [data-slot="trend-indicator"]`,
    )
    return [badge?.textContent, badge?.className.includes('success')]
  }

  expect(change('open')).toEqual(['Down 8%', true])
  expect(change('late')).toEqual(['Up 12%', false])
  expect(change('sla')).toEqual(['Up 1.2%', true])
  expect(screen.getByRole('region', { name: 'On time' }).textContent).toContain(
    '94.3%',
  )
})

test('the table reports the page and the action of a row', async () => {
  const onPageChange = mock()
  const onRowAction = mock()
  render(
    <FulfillmentDashboard1
      {...none}
      exceptions={exceptions}
      onPageChange={onPageChange}
      onRowAction={onRowAction}
      pagination={{ page: 1, pageCount: 3 }}
      rowActions={[{ id: 'notify', label: 'Notify' }]}
    />,
  )
  const pages = within(
    screen.getByRole('navigation', { name: 'Exceptions pagination' }),
  )
  fireEvent.click(pages.getByRole('button', { name: 'Next page' }))
  fireEvent.click(pages.getByRole('button', { name: 'Last page' }))
  expect(onPageChange.mock.calls).toEqual([[2], [3]])

  fireEvent.click(screen.getByRole('button', { name: 'Actions for ORD-1' }))
  fireEvent.click(await screen.findByRole('menuitem', { name: 'Notify' }))
  expect(onRowAction).toHaveBeenCalledWith('notify', 'e1')
})

test('it shows loading, then the error with a retry, then the empty state', () => {
  const onRetry = mock()
  const { container, rerender } = render(
    <FulfillmentDashboard1 {...none} error onRetry={onRetry} pending />,
  )
  expect(container.querySelector('[aria-busy="true"]')).not.toBeNull()
  expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull()

  rerender(<FulfillmentDashboard1 {...none} error onRetry={onRetry} />)
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(onRetry).toHaveBeenCalledTimes(1)
  expect(screen.queryByText('No shipping exceptions')).toBeNull()

  rerender(<FulfillmentDashboard1 {...none} />)
  expect(screen.getByText('No shipping exceptions')).toBeTruthy()
})

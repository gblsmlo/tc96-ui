import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')

const { RevenueDashboard1 } = await import('./revenue-dashboard-1')

afterEach(cleanup)

const none = {
  channels: [{ id: 'web', label: 'Web' }],
  kpis: [],
  onSortChange: mock(),
  orders: [],
  sales: [],
  sort: { direction: 'asc', key: 'total' } as const,
}

test('a column header flips its own order and starts another one ascending', () => {
  const onSortChange = mock()
  render(
    <RevenueDashboard1
      {...none}
      onSortChange={onSortChange}
      orders={[
        {
          customer: 'Ana',
          id: 'o1',
          number: '#1',
          placedAt: 'Nov 24',
          status: { label: 'Paid' },
          total: 389.9,
        },
      ]}
    />,
  )
  expect(
    screen
      .getByRole('button', { name: 'Sort by Total' })
      .closest('th')
      ?.getAttribute('aria-sort'),
  ).toBe('ascending')

  fireEvent.click(screen.getByRole('button', { name: 'Sort by Total' }))
  fireEvent.click(screen.getByRole('button', { name: 'Sort by Customer' }))
  expect(onSortChange.mock.calls).toEqual([
    [{ direction: 'desc', key: 'total' }],
    [{ direction: 'asc', key: 'customer' }],
  ])
})

test('the amounts follow the locale and the currency', () => {
  render(
    <RevenueDashboard1
      {...none}
      currency="USD"
      kpis={[
        { format: 'currency', id: 'revenue', label: 'Revenue', value: 482300 },
      ]}
    />,
  )
  expect(screen.getByRole('region', { name: 'Revenue' }).textContent).toContain(
    '$482,300',
  )
})

test('it shows loading, then the error with a retry, then the empty state', () => {
  const onRetry = mock()
  const { container, rerender } = render(
    <RevenueDashboard1 {...none} error onRetry={onRetry} pending />,
  )
  expect(container.querySelector('[aria-busy="true"]')).not.toBeNull()
  expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull()

  rerender(<RevenueDashboard1 {...none} error onRetry={onRetry} />)
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(onRetry).toHaveBeenCalledTimes(1)
  expect(screen.queryByText('No sales recorded')).toBeNull()

  rerender(<RevenueDashboard1 {...none} />)
  expect(screen.getByText('No sales recorded')).toBeTruthy()
})

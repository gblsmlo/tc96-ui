import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')

const { FinanceDashboard1 } = await import('./finance-dashboard-1')

afterEach(cleanup)

const none = {
  cashFlow: [],
  dueSoon: [],
  expenseByCategory: [],
  incomeByCategory: [],
}

test('a negative balance is marked and the dates of the projections are shown', () => {
  const { container } = render(
    <FinanceDashboard1
      {...none}
      balances={{
        projections: [{ cents: 2_500_000, date: '2026-12-25' }],
        realizedCents: -300_000,
        scope: 'All accounts',
      }}
      currency="USD"
      timeZone="UTC"
    />,
  )
  const realized = container.querySelector('[data-metric="realized"]')

  expect(realized?.textContent).toContain('-$3,000.00')
  expect(
    realized?.querySelector('[data-slot="dashboard-metric-value"]')?.className,
  ).toContain('destructive')
  expect(
    container.querySelector('[data-metric="projected-2026-12-25"]')
      ?.textContent,
  ).toContain('12/25/2026')
})

test('the client money reports the page the person moves to', () => {
  const onClientMoneyPageChange = mock()
  render(
    <FinanceDashboard1
      {...none}
      clientMoney={[{ heldCents: 700_000, id: 'c1', name: 'Ana Souza' }]}
      clientMoneyPagination={{ page: 2, pageCount: 4 }}
      onClientMoneyPageChange={onClientMoneyPageChange}
    />,
  )
  const pages = within(
    screen.getByRole('navigation', { name: 'Client money pagination' }),
  )
  fireEvent.click(pages.getByRole('button', { name: 'First page' }))
  fireEvent.click(pages.getByRole('button', { name: 'Next page' }))
  expect(onClientMoneyPageChange.mock.calls).toEqual([[1], [3]])
})

test('it shows loading, then the error with a retry, then the empty state', () => {
  const onRetry = mock()
  const { container, rerender } = render(
    <FinanceDashboard1 {...none} error onRetry={onRetry} pending />,
  )
  expect(container.querySelector('[aria-busy="true"]')).not.toBeNull()
  expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull()

  rerender(<FinanceDashboard1 {...none} error onRetry={onRetry} />)
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(onRetry).toHaveBeenCalledTimes(1)
  expect(screen.queryByText('No entries in the period')).toBeNull()

  rerender(<FinanceDashboard1 {...none} />)
  expect(screen.getByText('No entries in the period')).toBeTruthy()
})

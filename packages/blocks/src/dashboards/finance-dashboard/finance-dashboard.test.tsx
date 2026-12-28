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

const { FinanceDashboard2 } = await import('./finance-dashboard-2')

const nothing = { categories: [], largestExpenses: [], months: [] }

test('a rise of the expenses reads as worse, and a total with no change says so', () => {
  const { container } = render(
    <FinanceDashboard2
      {...nothing}
      totals={{
        expenses: { cents: 500_000, change: 0.1 },
        income: { cents: 900_000, change: 0.1 },
        saved: { cents: 400_000, change: 0 },
        savingsRate: { ratio: null },
      }}
    />,
  )
  const card = (id: string) => container.querySelector(`[data-total="${id}"]`)

  expect(card('income')?.textContent).toContain('Better than the period before')
  expect(card('expenses')?.textContent).toContain(
    'Worse than the period before',
  )
  expect(
    card('expenses')
      ?.querySelector('[data-slot="trend-indicator"]')
      ?.getAttribute('data-direction'),
  ).toBe('up')
  expect(card('saved')?.textContent).toContain('Same as the period before')
  expect(card('savingsRate')?.textContent).toBe(
    'Savings rateNo dataNothing to compare with',
  )
})

test('a category, an expense and the export are buttons only with their callbacks', () => {
  const onCategoryOpen = mock()
  const onExpenseOpen = mock()
  const onExport = mock()
  const data = {
    ...nothing,
    categories: [
      { cents: 120_000, id: 'market', name: 'Groceries', previousCents: 0 },
    ],
    largestExpenses: [
      {
        amountCents: 80_000,
        category: 'Groceries',
        date: '2026-12-05',
        id: 'e1',
        title: 'Monthly shopping',
      },
    ],
  }
  const { rerender } = render(<FinanceDashboard2 {...data} />)
  expect(screen.queryAllByRole('button')).toEqual([])
  expect(screen.getByText('Groceries · 12/05/2026')).toBeTruthy()

  rerender(
    <FinanceDashboard2
      {...data}
      onCategoryOpen={onCategoryOpen}
      onExpenseOpen={onExpenseOpen}
      onExport={onExport}
    />,
  )
  fireEvent.click(
    screen.getByRole('button', { name: 'Open the expenses of Groceries' }),
  )
  fireEvent.click(
    screen.getByRole('button', { name: 'Open the expense Monthly shopping' }),
  )
  fireEvent.click(screen.getByRole('button', { name: 'Export' }))
  expect(onCategoryOpen.mock.calls).toEqual([['market']])
  expect(onExpenseOpen.mock.calls).toEqual([['e1']])
  expect(onExport).toHaveBeenCalledTimes(1)
})

test('the report shows loading, then the error with a retry, then the empty state', () => {
  const onExport = mock()
  const onRetry = mock()
  const { container, rerender } = render(
    <FinanceDashboard2
      {...nothing}
      error
      onExport={onExport}
      onRetry={onRetry}
      pending
    />,
  )
  expect(container.querySelector('[aria-busy="true"]')).not.toBeNull()
  expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull()

  rerender(
    <FinanceDashboard2
      {...nothing}
      error
      onExport={onExport}
      onRetry={onRetry}
    />,
  )
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(onRetry).toHaveBeenCalledTimes(1)
  expect(screen.queryByText('Nothing in this period')).toBeNull()
  expect(screen.queryByRole('button', { name: 'Export' })).toBeNull()

  rerender(<FinanceDashboard2 {...nothing} onExport={onExport} />)
  expect(screen.getByText('Nothing in this period')).toBeTruthy()
  expect(screen.queryByRole('button', { name: 'Export' })).toBeNull()
})

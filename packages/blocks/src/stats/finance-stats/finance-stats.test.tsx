import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')

const { FinanceStats1 } = await import('./finance-stats-1')

afterEach(cleanup)

const summary = {
  cash: { balance: 48_250, change: 0.062 },
  payables: {
    days: [
      { amount: 1450, date: '2026-12-09' },
      { amount: 3100, date: '2026-12-10' },
      { amount: 0, date: '2026-12-11' },
    ],
    today: '2026-12-10',
  },
  receivables: { overdue: 5800, total: 32_400 },
  result: { expenses: 31_860, income: 41_200 },
}

const stat = (name: string) => within(screen.getByRole('region', { name }))

test('each stat writes its number, added up from the summary', () => {
  render(<FinanceStats1 summary={summary} />)

  expect(stat('Cash balance').getByText('$48,250')).toBeTruthy()
  expect(stat('To receive').getByText('$32,400')).toBeTruthy()
  expect(stat('To pay in 3 days').getByText('$4,550')).toBeTruthy()
  expect(stat('Result of the month').getByText('+$9,340')).toBeTruthy()
})

test('the bills of today are the ones of the day the app says, not the first', () => {
  render(<FinanceStats1 summary={summary} />)
  const payables = stat('To pay in 3 days')

  expect(payables.getByText('$3,100').parentElement?.textContent).toBe(
    '$3,100today',
  )
  expect(
    payables.getAllByRole('listitem').map((day) => day.dataset.today),
  ).toEqual(['false', 'true', 'false'])
})

test('income and expenses share one scale', () => {
  render(<FinanceStats1 summary={summary} />)
  const [income, expenses] = stat('Result of the month').getAllByRole('meter')

  expect(income?.getAttribute('aria-valuemax')).toBe('41200')
  expect(expenses?.getAttribute('aria-valuemax')).toBe('41200')
  expect(expenses?.getAttribute('aria-valuetext')).toBe('$31,860')
})

test('a month with more out than in is negative', () => {
  render(
    <FinanceStats1
      summary={{ ...summary, result: { expenses: 500, income: 200 } }}
    />,
  )

  expect(stat('Result of the month').getByText('-$300')).toBeTruthy()
})

test('a company with no movement draws empty bars', () => {
  render(
    <FinanceStats1
      summary={{
        cash: { balance: 0 },
        payables: { days: [], today: '2026-12-10' },
        receivables: { overdue: 0, total: 0 },
        result: { expenses: 0, income: 0 },
      }}
    />,
  )

  expect(document.body.innerHTML).not.toContain('NaN')
  expect(screen.getAllByRole('region')).toHaveLength(4)
})

test('loading wins over the error, and the error over the empty text', () => {
  const onRetry = mock(() => {})
  const { rerender } = render(<FinanceStats1 error onRetry={onRetry} pending />)
  expect(
    screen.getByRole('status', { name: 'Loading the financial summary' }),
  ).toBeTruthy()

  rerender(<FinanceStats1 error onRetry={onRetry} />)
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(onRetry).toHaveBeenCalledTimes(1)
  expect(screen.queryByText('No financial data yet')).toBeNull()

  rerender(<FinanceStats1 />)
  expect(screen.getByText('No financial data yet')).toBeTruthy()
})

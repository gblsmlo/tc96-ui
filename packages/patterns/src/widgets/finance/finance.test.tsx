import { afterEach, expect, test } from 'bun:test'

await import('../test/dom')

const { cleanup, render, screen, within } =
  await import('@testing-library/react')
const {
  AssetStatWidget,
  BalanceWidget,
  BudgetWidget,
  CashFlowWidget,
  InvoiceStatusWidget,
  MarketShareWidget,
  RiskScoreWidget,
  TransactionsWidget,
} = await import('./index')

afterEach(cleanup)

const rows = () => screen.getAllByRole('listitem').map((row) => row.textContent)

test('a credit carries a plus sign and kind wins over the sign', () => {
  render(
    <TransactionsWidget
      title="Transactions"
      transactions={[
        { amount: 4850, id: 'salary', name: 'Salary' },
        { amount: -86.4, id: 'market', meta: 'Jun 1', name: 'Market' },
        { amount: -20, id: 'refund', kind: 'credit', name: 'Refund' },
      ]}
    />,
  )

  expect(rows()).toEqual([
    'Salary+$4,850.00',
    'MarketJun 1-$86.40',
    'Refund+$20.00',
  ])
})

test('expand folds the transactions as in the other widgets', () => {
  render(
    <TransactionsWidget
      expand={{ expandLabel: (hidden) => `${hidden} more`, visibleCount: 1 }}
      title="Transactions"
      transactions={[
        { amount: 1, id: 'a', name: 'A' },
        { amount: 2, id: 'b', name: 'B' },
      ]}
    />,
  )

  expect(rows()).toHaveLength(1)
  expect(screen.getByRole('button').textContent).toBe('1 more')
})

test('without transactions the empty text takes the place of the list', () => {
  render(<TransactionsWidget title="Transactions" transactions={[]} />)

  expect(screen.getByRole('region').textContent).toBe(
    'TransactionsNo transactions',
  )
})

test('a budget past its limit is marked and its meter stops at the limit', () => {
  render(
    <BudgetWidget
      categories={[
        { id: 'food', label: 'Food', limit: 600, spent: 150 },
        { id: 'dining', label: 'Dining', limit: 200, spent: 300 },
      ]}
      title="Budget"
    />,
  )
  const [food, dining] = screen.getAllByRole('listitem')

  expect(screen.getByRole('region').textContent).toStartWith(
    'BudgetSpent$450.00Limit $800.00',
  )
  expect(food?.hasAttribute('data-over')).toBe(false)
  expect(dining?.getAttribute('data-over')).toBe('true')
  expect(dining?.textContent).toEndWith('150.00%')
  expect(
    screen.getByRole('meter', { name: 'Dining' }).getAttribute('aria-valuenow'),
  ).toBe('200')
})

test('the locale of format also writes the shares read by screen readers', () => {
  render(
    <InvoiceStatusWidget
      format={{ currency: 'BRL', locale: 'pt-BR' }}
      statuses={[
        { count: 3, id: 'paid', label: 'Paid', tone: 'success', value: 75 },
        { id: 'due', label: 'Due', tone: 'warning', value: 25 },
      ]}
      title="Invoices"
    />,
  )
  const shares = screen.getAllByRole('list')[0]

  expect(
    [...(shares?.children ?? [])].map((share) => share.textContent),
  ).toEqual(['Paid: 75,00%', 'Due: 25,00%'])
})

test('each segment reads its share of the total', () => {
  render(
    <MarketShareWidget
      segments={[
        { change: 0.0044, id: 'btc', label: 'Bitcoin', value: 3 },
        { id: 'eth', label: 'Ethereum', value: 1 },
      ]}
      title="Market"
    />,
  )

  expect(rows()).toEqual(['Up 0.44%Bitcoin: 75.00%', 'Ethereum: 25.00%'])
})

test('the name and the symbol of an asset name its card', () => {
  render(<AssetStatWidget label="Rate" name="Zcash" symbol="ZEC" value={12} />)

  expect(screen.getByRole('region', { name: 'Zcash ZEC' }).textContent).toBe(
    'Zcash ZECRate$12.00',
  )
})

test('a risk score is a meter between its bounds', () => {
  render(<RiskScoreWidget max={10} min={1} score={7} title="Risk" />)
  const meter = screen.getByRole('meter', { name: 'Risk' })

  expect(
    ['aria-valuemin', 'aria-valuenow', 'aria-valuemax'].map((name) =>
      meter.getAttribute(name),
    ),
  ).toEqual(['1', '7', '10'])
})

test('the cards with a chart take an action in the header and name the chart', () => {
  render(
    <>
      <BalanceWidget
        action={<button type="button">Year</button>}
        change={0.1}
        data={[
          { label: 'May', value: 10 },
          { label: 'Jun', value: 20 },
        ]}
        title="Balance"
        value={20}
      />
      <CashFlowWidget
        action={<button type="button">Quarter</button>}
        data={[{ expenses: 30, income: 20, label: 'May' }]}
        title="Cash flow"
      />
    </>,
  )
  const balance = within(screen.getByRole('region', { name: 'Balance' }))
  const cashFlow = screen.getByRole('region', { name: 'Cash flow' })

  expect(balance.getByRole('button', { name: 'Year' })).toBeTruthy()
  expect(balance.getByRole('img', { name: /^Balance/ })).toBeTruthy()
  expect(within(cashFlow).getByRole('button').textContent).toBe('Quarter')
  expect(
    within(cashFlow)
      .getAllByRole('definition')
      .map((total) => total.textContent),
  ).toEqual(['$20.00', '$30.00', '-$10.00'])
})

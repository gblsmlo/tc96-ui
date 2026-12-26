import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')

const { FinanceWidget1 } = await import('./finance-widget-1')
const { FinanceWidget2 } = await import('./finance-widget-2')
const { FinanceWidget3 } = await import('./finance-widget-3')
const { FinanceWidget4 } = await import('./finance-widget-4')
const { FinanceWidget5 } = await import('./finance-widget-5')
const { FinanceWidget6 } = await import('./finance-widget-6')
const { FinanceWidget7 } = await import('./finance-widget-7')
const { FinanceWidget9 } = await import('./finance-widget-9')
const { FinanceWidget10 } = await import('./finance-widget-10')

afterEach(cleanup)

const rows = () => screen.getAllByRole('listitem').map((row) => row.textContent)

test('a credit carries a plus sign and kind wins over the sign', () => {
  render(
    <FinanceWidget6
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
    <FinanceWidget6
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
  render(<FinanceWidget6 title="Transactions" transactions={[]} />)

  expect(screen.getByRole('region').textContent).toBe(
    'TransactionsNo transactions',
  )
})

test('a budget past its limit is marked and its meter stops at the limit', () => {
  render(
    <FinanceWidget1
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

test('every category shows its percent at the tip, also past the limit', () => {
  render(
    <FinanceWidget1
      categories={[
        { id: 'none', label: 'None', limit: 100, spent: 0 },
        { id: 'part', label: 'Part', limit: 100, spent: 40 },
        { id: 'full', label: 'Full', limit: 100, spent: 100 },
        { id: 'over', label: 'Over', limit: 100, spent: 130 },
        { id: 'unlimited', label: 'No limit', limit: 0, spent: 0 },
      ]}
      expand={{ visibleCount: 5 }}
      title="Budget"
    />,
  )

  expect(
    screen
      .getAllByRole('meter')
      .map(
        (meter) =>
          meter.querySelector('[data-slot="budget-percent"]')?.textContent,
      ),
  ).toEqual(['0%', '40%', '100%', '130%', '0%'])
})

test('the locale of format also writes the shares read by screen readers', () => {
  render(
    <FinanceWidget3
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
    <FinanceWidget4
      segments={[
        { change: 0.0044, id: 'btc', label: 'Bitcoin', value: 3 },
        { id: 'eth', label: 'Ethereum', value: 1 },
      ]}
      title="Market"
    />,
  )

  expect(rows()).toEqual(['Up 0.44%Bitcoin: 75.00%', 'Ethereum: 25.00%'])
})

test('a risk score is a meter between its bounds', () => {
  render(<FinanceWidget5 max={10} min={1} score={7} title="Risk" />)
  const meter = screen.getByRole('meter', { name: 'Risk' })

  expect(
    ['aria-valuemin', 'aria-valuenow', 'aria-valuemax'].map((name) =>
      meter.getAttribute(name),
    ),
  ).toEqual(['1', '7', '10'])
})

test('a cash flow takes an action in the header and totals its periods', () => {
  render(
    <FinanceWidget2
      action={<button type="button">Quarter</button>}
      data={[{ expenses: 30, income: 20, label: 'May' }]}
      title="Cash flow"
    />,
  )
  const cashFlow = screen.getByRole('region', { name: 'Cash flow' })

  expect(within(cashFlow).getByRole('button').textContent).toBe('Quarter')
  expect(
    within(cashFlow)
      .getAllByRole('definition')
      .map((total) => total.textContent),
  ).toEqual(['$20.00', '$30.00', '-$10.00'])
})

test('no asset at all and no asset under a status are different states', () => {
  const { rerender } = render(<FinanceWidget7 movers={[]} />)
  expect(screen.getByText('No assets')).toBeTruthy()
  expect(screen.queryByRole('button', { name: 'Filter' })).toBeNull()

  rerender(
    <FinanceWidget7
      movers={[]}
      onStatusFilterChange={() => {}}
      statusFilter={['halted']}
    />,
  )
  expect(screen.getByText('No assets found')).toBeTruthy()
  expect(screen.getByRole('button', { name: 'Filter (1)' })).toBeTruthy()
})

test('the balance takes an action in the header and names its chart', () => {
  render(
    <FinanceWidget9
      action={<button type="button">Year</button>}
      change={0.1}
      data={[
        { label: 'May', value: 10 },
        { label: 'Jun', value: 20 },
      ]}
      title="Balance"
      value={20}
    />,
  )
  const balance = within(screen.getByRole('region', { name: 'Balance' }))

  expect(balance.getByRole('button', { name: 'Year' })).toBeTruthy()
  expect(balance.getByRole('img', { name: /^Balance/ })).toBeTruthy()
})

test('an asset says whether its change went up, down or nowhere', () => {
  render(
    <FinanceWidget10
      assets={[
        { change: 0.0043, id: 'btc', name: 'Bitcoin', value: '$10' },
        { change: -0.0123, id: 'eth', name: 'Ethereum', value: '$5' },
        { change: 0, id: 'usdc', name: 'USDC', value: '$1' },
        { id: 'new', name: 'New', value: '$2' },
      ]}
      expand={{ visibleCount: 4 }}
      title="Assets"
    />,
  )

  expect(rows()).toEqual([
    'Bitcoin$10Up 0.43%',
    'Ethereum$5Down 1.23%',
    'USDC$1No change 0.00%',
    'New$2',
  ])
})

test('an asset row reads its name, value and secondary figure', () => {
  render(
    <FinanceWidget10
      assets={[{ id: 'btc', meta: '+1', name: 'Bitcoin', value: '$10' }]}
      labels={{ list: 'Leaders' }}
      title="Assets"
    />,
  )

  expect(screen.getByRole('list', { name: 'Leaders' })).toBeTruthy()
  expect(rows()).toEqual(['Bitcoin$10+1'])
})

test.each([
  [
    'FinanceWidget1',
    (state: object) => (
      <FinanceWidget1 categories={[]} title="Title" {...state} />
    ),
  ],
  [
    'FinanceWidget2',
    (state: object) => <FinanceWidget2 data={[]} title="Title" {...state} />,
  ],
  [
    'FinanceWidget3',
    (state: object) => (
      <FinanceWidget3 statuses={[]} title="Title" {...state} />
    ),
  ],
  [
    'FinanceWidget4',
    (state: object) => (
      <FinanceWidget4 segments={[]} title="Title" {...state} />
    ),
  ],
  [
    'FinanceWidget5',
    (state: object) => <FinanceWidget5 title="Title" {...state} />,
  ],
  [
    'FinanceWidget6',
    (state: object) => (
      <FinanceWidget6 transactions={[]} title="Title" {...state} />
    ),
  ],
  [
    'FinanceWidget7',
    (state: object) => <FinanceWidget7 movers={[]} {...state} />,
  ],
  [
    'FinanceWidget9',
    (state: object) => (
      <FinanceWidget9 data={[]} title="Title" value={0} {...state} />
    ),
  ],
  [
    'FinanceWidget10',
    (state: object) => <FinanceWidget10 assets={[]} title="Title" {...state} />,
  ],
])('%s shows its loading state, then its error with a retry', (_, block) => {
  const onRetry = mock()
  const { container, rerender } = render(block({ error: true, pending: true }))
  expect(container.querySelector('[aria-busy="true"]')).not.toBeNull()
  expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull()

  rerender(block({ error: true, onRetry }))
  expect(container.querySelector('[aria-busy="true"]')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(onRetry).toHaveBeenCalledTimes(1)
})

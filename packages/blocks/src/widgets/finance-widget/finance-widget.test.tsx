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
const { FinanceWidget11 } = await import('./finance-widget-11')
const { FinanceWidget12 } = await import('./finance-widget-12')
const { FinanceWidget13 } = await import('./finance-widget-13')
const { FinanceWidget14 } = await import('./finance-widget-14')
const { settleUp } = await import('./finance-widget-14/settle-up')
const { FinanceWidget15 } = await import('./finance-widget-15')
const { FinanceWidget16 } = await import('./finance-widget-16')
const { FinanceWidget17 } = await import('./finance-widget-17')
const { FinanceWidget18 } = await import('./finance-widget-18')
const { FinanceWidget19 } = await import('./finance-widget-19')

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
    'Budget$350left of $800',
  )
  expect(food?.hasAttribute('data-over')).toBe(false)
  expect(dining?.getAttribute('data-over')).toBe('true')
  expect(food?.textContent).toStartWith('Food$450 left of $600')
  expect(dining?.textContent).toStartWith('Dining$100 over $200')
  expect(
    screen.getByRole('meter', { name: 'Dining' }).getAttribute('aria-valuenow'),
  ).toBe('200')
})

test('a budget passed as a whole says by how much', () => {
  render(
    <FinanceWidget1
      categories={[{ id: 'food', label: 'Food', limit: 100, spent: 130 }]}
      title="Budget"
    />,
  )
  expect(screen.getByRole('region').textContent).toStartWith(
    'Budget$30over $100',
  )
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
  expect(within(cashFlow).getByText('-$10')).toBeTruthy()
  expect(within(cashFlow).getByText('$20')).toBeTruthy()
  expect(within(cashFlow).getByText('$30')).toBeTruthy()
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

test('what is free is split by the days left, and the bill gives its id back', () => {
  const onPay = mock()
  render(
    <FinanceWidget11
      daysLeft={6}
      due={{ amount: 89.9, id: 'net', name: 'Internet', note: 'Due today' }}
      free={770}
      onPay={onPay}
      title="Free"
    />,
  )
  expect(screen.getByText('$770')).toBeTruthy()
  expect(screen.getByText('$128 a day, for 6 days.')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Pay Internet' }))
  expect(onPay).toHaveBeenCalledWith('net')
})

test('when nothing is free there is no amount for the day', () => {
  render(<FinanceWidget11 daysLeft={6} free={-50} title="Free" />)
  expect(screen.getByRole('region').textContent).toBe('FreePassed by $50')
})

test('the total of the month is the sum of its parts', () => {
  render(
    <FinanceWidget12
      parts={[
        { amount: 300, id: 'bills', label: 'Bills' },
        { amount: 100, highlighted: true, id: 'free', label: 'Free' },
      ]}
      title="Month"
    />,
  )
  expect(screen.getByText('$400')).toBeTruthy()
  expect(rows()).toEqual(['Bills$300', 'Free$100'])
})

test('the slider moves the end of the goal and the amount of a month with it', () => {
  const onSave = mock()
  const { container } = render(
    <FinanceWidget13
      defaultMonths={5}
      freeMonthly={110}
      onSave={onSave}
      saved={100}
      target={700}
      title="Trip"
      today="2026-12-26"
    />,
  )
  expect(screen.getByRole('status').textContent).toBe(
    '$120a month, to be ready in May 2027It is $10 above the $110 usually free in a month.',
  )
  const slider = container.querySelector('input[type="range"]')
  if (!slider) throw new Error('no slider')
  expect(slider.getAttribute('aria-label')).toBe('Months until then')
  fireEvent.change(slider, { target: { value: '6' } })
  fireEvent.click(screen.getByRole('button', { name: 'Keep this plan' }))
  expect(onSave).toHaveBeenCalledWith({
    endsOn: '2027-06-01',
    monthly: 100,
    months: 6,
  })
})

const person = (id: string, paid: number, share: number) => ({
  id,
  label: id,
  paid,
  share,
})

test.each([
  [
    [person('Ana', 214, 180), person('Bia', 86, 120)],
    [{ amount: 34, fromId: 'Bia', toId: 'Ana' }],
  ],
  [
    [person('Ana', 90, 30), person('Bia', 0, 30), person('Caio', 0, 30)],
    [
      { amount: 30, fromId: 'Bia', toId: 'Ana' },
      { amount: 30, fromId: 'Caio', toId: 'Ana' },
    ],
  ],
  [[person('Ana', 10, 10), person('Bia', 10, 10)], []],
])('the payments leave nobody owing', (people, transfers) => {
  expect(settleUp(people)).toEqual(transfers)
})

test('an even house has no payment to mark', () => {
  render(
    <FinanceWidget14
      onSettle={mock()}
      people={[person('Ana', 10, 10), person('Bia', 10, 10)]}
      title="House"
    />,
  )
  expect(screen.getByText('Everyone is even')).toBeTruthy()
  expect(screen.queryByRole('button')).toBeNull()
})

test('the request of an allowance goes back with its answer', () => {
  const onAnswer = mock()
  render(
    <FinanceWidget15
      onAnswer={onAnswer}
      people={[{ id: 'lia', label: 'Lia', left: 30, total: 80 }]}
      request={{ amount: 45, id: 'cinema', name: 'Lia', reason: 'Cinema' }}
      title="Allowances"
    />,
  )
  expect(screen.getByText('Lia asked for $45')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Not now' }))
  expect(onAnswer).toHaveBeenCalledWith('cinema', false)
})

test('an answer carries the category and brings the next expense', () => {
  const onAnswer = mock()
  render(
    <FinanceWidget16
      categories={[
        { id: 'food', label: 'Food' },
        { id: 'home', label: 'Home' },
      ]}
      expenses={[
        { amount: 10, categoryId: 'food', id: 'a', name: 'Market' },
        { amount: 20, id: 'b', name: 'Hardware store' },
      ]}
      onAnswer={onAnswer}
      title="To sort"
    />,
  )
  expect(screen.getByText('1 more after this')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'It is shared' }))
  fireEvent.click(screen.getByRole('button', { name: 'Home' }))
  fireEvent.click(screen.getByRole('button', { name: 'It is mine' }))
  expect(onAnswer.mock.calls).toEqual([
    [{ categoryId: 'food', id: 'a', shared: true }],
    [{ categoryId: 'home', id: 'b', shared: false }],
  ])
  expect(screen.getByText('Everything is sorted')).toBeTruthy()
})

test('a wish says what is missing or what stays free, and decides only with a callback', () => {
  const onBuy = mock()
  const { rerender } = render(
    <FinanceWidget17
      delay={{ goal: 'Trip', months: 2 }}
      free={1200}
      name="Sofa"
      price={3400}
      saving={{ monthly: 500, months: 1 }}
      title="Buy it now?"
    />,
  )
  expect(screen.getByText('$2,200 above the free money')).toBeTruthy()
  expect(screen.getByRole('meter').getAttribute('aria-valuetext')).toBe(
    '$1,200',
  )
  expect(
    screen.getAllByRole('definition').map((stat) => stat.textContent),
  ).toEqual(['1 month', '2 months'])
  expect(screen.queryByRole('button')).toBeNull()

  rerender(
    <FinanceWidget17
      free={4000}
      name="Sofa"
      onBuy={onBuy}
      price={3400}
      title="Buy it now?"
    />,
  )
  expect(
    screen.getByText('The free money pays for it and $600 stays free'),
  ).toBeTruthy()
  expect(
    screen.getAllByRole('button').map((button) => button.textContent),
  ).toEqual(['Buy now'])
  fireEvent.click(screen.getByRole('button', { name: 'Buy now' }))
  expect(onBuy).toHaveBeenCalledTimes(1)
})

test('the person on screen votes from their own row and takes the vote back', () => {
  const onVote = mock()
  render(
    <FinanceWidget17
      free={1200}
      name="Sofa"
      onVote={onVote}
      price={3400}
      title="Buy it now?"
      voterId="ana"
      voters={[
        { id: 'ana', label: 'Ana', vote: 'for' },
        { id: 'bia', label: 'Bia', vote: 'against' },
        { id: 'caio', label: 'Caio', vote: null },
      ]}
    />,
  )
  const [ana, bia, caio] = within(
    screen.getByRole('list', { name: 'Votes of the house' }),
  ).getAllByRole('listitem')
  expect(within(ana as HTMLElement).getAllByRole('button')).toHaveLength(2)
  expect(bia?.textContent).toBe('BBiaAgainst')
  expect(caio?.textContent).toBe('CCaioHas not voted')
  fireEvent.click(screen.getByRole('button', { name: 'Against' }))
  fireEvent.click(screen.getByRole('button', { name: 'For' }))
  expect(onVote.mock.calls).toEqual([['against'], [null]])
})

test('the frame of an icon takes the primary color, unless the category has its own', () => {
  const { container } = render(
    <FinanceWidget1
      categories={[
        { icon: <svg />, id: 'food', label: 'Food', limit: 600, spent: 150 },
        {
          color: 'red',
          icon: <svg />,
          id: 'home',
          label: 'Home',
          limit: 200,
          spent: 100,
        },
      ]}
      title="Budget"
    />,
  )
  const frames = container.querySelectorAll<HTMLElement>(
    '[data-slot="icon-frame"]',
  )
  expect([...frames].map((frame) => frame.style.color)).toEqual([
    'var(--primary)',
    'red',
  ])
})

const dayResults = [
  { amount: 500, date: '2026-12-01' },
  { amount: -320, date: '2026-12-02' },
  { amount: 0, date: '2026-12-03' },
  { amount: -9999, date: '2026-11-30' },
]

test('each day says its result, and the ones of another month are left out', () => {
  const { container } = render(
    <FinanceWidget18 days={dayResults} month="2026-12" title="Days" />,
  )
  expect(container.querySelectorAll('[data-date]')).toHaveLength(31)
  expect(
    [...container.querySelectorAll('li[data-tone]')].map((day) => [
      day.getAttribute('data-date'),
      day.getAttribute('data-tone'),
      day.querySelector('[data-slot="day-amount"]')?.lastChild?.textContent,
    ]),
  ).toEqual([
    ['2026-12-01', 'positive', '+$500'],
    ['2026-12-02', 'negative', '-$320'],
    ['2026-12-03', 'neutral', '$0'],
  ])
  expect(
    container.querySelector('[data-slot="month-result"]')?.textContent,
  ).toBe('$180Net')
})

test('the first day sits under its weekday, for both starts of the week', () => {
  const column = (container: HTMLElement) =>
    container.querySelector<HTMLElement>('[data-date="2026-12-01"]')?.style
      .gridColumnStart
  const { container, rerender } = render(
    <FinanceWidget18 days={dayResults} month="2026-12" title="Days" />,
  )
  expect(column(container)).toBe('3')
  rerender(
    <FinanceWidget18
      days={dayResults}
      month="2026-12"
      title="Days"
      weekStartsOn={1}
    />,
  )
  expect(column(container)).toBe('2')
})

test('picking a day shows its amount, and picking it again takes it away', () => {
  const { container } = render(
    <FinanceWidget18 days={dayResults} month="2026-12" title="Days" />,
  )
  const result = () =>
    container.querySelector('[data-slot="day-result"]')?.textContent
  const day = screen.getByRole('button', {
    name: 'Wednesday, December 2: -$320',
  })
  expect(result()).toBeUndefined()
  fireEvent.click(day)
  expect(result()).toBe('-$320Dec 2')
  fireEvent.click(day)
  expect(result()).toBeUndefined()
})

test('the arrows ask for the month beside, across the year, also with no days', () => {
  const onMonthChange = mock()
  const { rerender } = render(
    <FinanceWidget18
      days={[]}
      month="2026-12"
      onMonthChange={onMonthChange}
      title="Days"
    />,
  )
  expect(screen.getByText('No movements in this month')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Next month' }))
  fireEvent.click(screen.getByRole('button', { name: 'Previous month' }))
  expect(onMonthChange.mock.calls).toEqual([['2027-01'], ['2026-11']])

  rerender(<FinanceWidget18 days={[]} month="2026-12" title="Days" />)
  expect(screen.queryByRole('button')).toBeNull()
})

test('the result of the month is optional and never enters the name of the card', () => {
  const { container, rerender } = render(
    <FinanceWidget18 days={dayResults} month="2026-12" title="Days" />,
  )
  const slot = (name: string) =>
    container.querySelector(`[data-slot="${name}"]`)?.textContent
  expect(slot('title-result')).toBe('Net $180')
  expect(screen.getByRole('region', { name: 'Days' })).toBeTruthy()

  rerender(
    <FinanceWidget18
      days={dayResults}
      month="2026-12"
      showNet={false}
      title="Days"
    />,
  )
  expect(slot('title-result')).toBeUndefined()
  expect(slot('month-result')).toBeUndefined()
  fireEvent.click(
    screen.getByRole('button', { name: 'Wednesday, December 2: -$320' }),
  )
  expect(slot('day-result')).toBe('-$320Dec 2')
})

const billCalendar = {
  bills: [
    {
      amount: 900,
      categoryId: 'home',
      date: '2026-12-05',
      id: 'rent',
      name: 'Rent',
    },
    {
      amount: 100,
      categoryId: 'home',
      date: '2026-12-05',
      id: 'fee',
      name: 'Fee',
    },
    {
      amount: 50,
      categoryId: 'web',
      date: '2026-12-05',
      id: 'net',
      name: 'Internet',
    },
    {
      amount: 70,
      categoryId: 'gym',
      date: '2026-11-05',
      id: 'gym',
      name: 'Gym',
    },
  ],
  categories: [
    { id: 'home', label: 'Home' },
    { id: 'web', label: 'Web' },
    { id: 'gym', label: 'Gym' },
  ],
  month: '2026-12',
  title: 'Bills',
}

test('a day has one dot per category, and the legend lists the ones of the month', () => {
  const { container } = render(<FinanceWidget19 {...billCalendar} />)
  const dots = container.querySelectorAll<HTMLElement>(
    '[data-slot="day-dots"] [data-slot="category-dot"]',
  )
  expect([...dots].map((dot) => dot.style.backgroundColor)).toEqual([
    'var(--chart-1)',
    'var(--chart-2)',
  ])
  expect(
    within(screen.getByRole('list', { name: 'Categories' }))
      .getAllByRole('listitem')
      .map((item) => item.textContent),
  ).toEqual(['Home', 'Web'])
  expect(
    container.querySelector('[data-slot="month-total"]')?.textContent,
  ).toBe('$1,050Total')
})

test('a day with more bills than it has room for counts the others, and dots write none', () => {
  const { container, rerender } = render(<FinanceWidget19 {...billCalendar} />)
  const written = () =>
    container.querySelector('[data-slot="day-bills"]')?.textContent
  expect(written()).toBe('Rent+2')
  rerender(<FinanceWidget19 {...billCalendar} display="dots" />)
  expect(written()).toBeUndefined()
})

test('a day opens its bills with their amounts and categories', async () => {
  render(<FinanceWidget19 {...billCalendar} />)
  fireEvent.click(
    screen.getByRole('button', {
      name: 'Saturday, December 5: Rent, Fee, Internet, $1,050',
    }),
  )
  const popup = await screen.findByRole('dialog', {
    name: 'Saturday, December 5',
  })
  expect(
    within(popup)
      .getAllByRole('listitem')
      .map((bill) => bill.textContent),
  ).toEqual(['Rent$900Home', 'Fee$100Home', 'Internet$50Web'])
})

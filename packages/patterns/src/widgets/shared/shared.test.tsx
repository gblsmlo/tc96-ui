import { afterEach, expect, mock, test } from 'bun:test'

await import('../test/dom')

const { act, cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')
const {
  Amount,
  AvatarStack,
  ExpandableList,
  ProgressRing,
  StatList,
  TrendIndicator,
  WidgetPeriodToggle,
  WidgetShell,
} = await import('./index')

afterEach(cleanup)

const rows = ['One', 'Two', 'Three', 'Four']
const list = (shown: readonly string[]) => (
  <ul>
    {shown.map((row) => (
      <li key={row}>{row}</li>
    ))}
  </ul>
)

test('an amount reads as US dollars until a format is passed', () => {
  const { container, rerender } = render(<Amount value={48250.75} />)
  expect(container.textContent).toBe('$48,250.75')

  rerender(
    <Amount
      dimFraction
      format={{ minimumIntegerDigits: 2, style: 'percent' }}
      value={0.0934}
    />,
  )
  expect(container.textContent).toBe('09.34%')
})

test('the sign of a trend gives its direction and the words before it', () => {
  const { container } = render(
    <>
      <TrendIndicator value={0.0044} />
      <TrendIndicator value={-0.0018} />
      <TrendIndicator value={0} />
      <TrendIndicator lowerIsBetter value={0.02} />
    </>,
  )
  const trends = [
    ...container.querySelectorAll('[data-slot="trend-indicator"]'),
  ]

  expect(trends.map((trend) => trend.textContent)).toEqual([
    'Up 0.44%',
    'Down 0.18%',
    'No change 0.00%',
    'Up 2.00%',
  ])
  expect(trends.map((trend) => trend.getAttribute('data-direction'))).toEqual([
    'up',
    'down',
    'flat',
    'up',
  ])
})

test('a trend takes other words and another format', () => {
  const { container } = render(
    <TrendIndicator
      format={{ maximumFractionDigits: 1, style: 'decimal' }}
      labels={{ down: 'Fell', flat: 'Same', up: 'Rose' }}
      value={-2}
    />,
  )

  expect(container.textContent).toBe('Fell 2')
})

test('people past max fold into a count that still names them', () => {
  render(
    <AvatarStack
      aria-label="Team"
      max={2}
      people={[
        { id: 'ana', label: 'Ana Martins' },
        { id: 'gabriel', label: 'Gabriel Melo' },
        { id: 'cris', label: 'Cris Lopes' },
        { id: 'dani', label: 'Dani Reis' },
      ]}
    />,
  )
  const people = within(
    screen.getByRole('list', { name: 'Team' }),
  ).getAllByRole('listitem')

  expect(people.map((person) => person.textContent)).toEqual([
    'AMAna Martins',
    'GMGabriel Melo',
    '+2Cris Lopes, Dani Reis',
  ])
})

test('a short list has no button', () => {
  render(
    <ExpandableList items={rows} visibleCount={4}>
      {list}
    </ExpandableList>,
  )

  expect(screen.getAllByRole('listitem')).toHaveLength(4)
  expect(screen.queryByRole('button')).toBeNull()
})

test('the button receives the number of hidden rows', () => {
  render(
    <ExpandableList
      expandLabel={(hidden) => `${hidden} more`}
      items={rows}
      visibleCount={3}
    >
      {list}
    </ExpandableList>,
  )

  expect(screen.getAllByRole('listitem')).toHaveLength(3)
  expect(screen.getByRole('button').textContent).toBe('1 more')
})

test('a controlled list asks to expand and waits for the caller', () => {
  const onExpandedChange = mock()
  render(
    <ExpandableList
      expanded={false}
      items={rows}
      onExpandedChange={onExpandedChange}
      visibleCount={3}
    >
      {list}
    </ExpandableList>,
  )
  fireEvent.click(screen.getByRole('button'))

  expect(onExpandedChange).toHaveBeenCalledTimes(1)
  expect(onExpandedChange).toHaveBeenCalledWith(true)
  expect(screen.getAllByRole('listitem')).toHaveLength(3)
})

test('without a collapse label an expanded list has no button', async () => {
  await act(async () =>
    render(
      <ExpandableList
        collapseLabel=""
        defaultExpanded
        items={rows}
        visibleCount={3}
      >
        {list}
      </ExpandableList>,
    ),
  )

  expect(screen.getAllByRole('listitem')).toHaveLength(4)
  expect(screen.queryByRole('button')).toBeNull()
})

test('a ring with no value yet is not a ring at zero', () => {
  const { container } = render(
    <>
      <ProgressRing ratio={0} />
      <ProgressRing empty ratio={0} />
    </>,
  )
  const [zero, empty] = container.querySelectorAll(
    '[data-slot="progress-ring"]',
  )

  expect(zero?.hasAttribute('data-empty')).toBe(false)
  expect(empty?.getAttribute('data-empty')).toBe('true')
})

test('each stat pairs its label with its value', () => {
  render(
    <StatList
      stats={[
        { id: 'current', label: 'This month', value: '$12,450' },
        { id: 'previous', label: 'Last month', value: '$10,230' },
      ]}
    />,
  )

  expect(
    screen
      .getAllByRole('term')
      .map((term) => [term.textContent, term.nextElementSibling?.textContent]),
  ).toEqual([
    ['This month', '$12,450'],
    ['Last month', '$10,230'],
  ])
})

test('the active period is pressed and none is without a value', () => {
  const options = [
    { label: 'Week', value: 'week' },
    { label: 'Month', value: 'month' },
  ]
  const pressed = () =>
    screen
      .getAllByRole('button')
      .map((button) => button.getAttribute('aria-pressed'))
  const { rerender } = render(
    <WidgetPeriodToggle options={options} value="month" />,
  )
  expect(screen.getByRole('group', { name: 'Period' })).toBeTruthy()
  expect(pressed()).toEqual(['false', 'true'])

  rerender(<WidgetPeriodToggle options={options} />)
  expect(pressed()).toEqual(['false', 'false'])
})

test('the shell is a region with the name the caller gives', () => {
  render(<WidgetShell aria-label="Revenue">$10</WidgetShell>)

  expect(screen.getByRole('region', { name: 'Revenue' }).tagName).toBe(
    'SECTION',
  )
})

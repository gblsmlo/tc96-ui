import { afterEach, expect, mock, test } from 'bun:test'
import { defineSummary, type SummaryValue } from './summary-schema'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')

const { Summary } = await import('./summary')

afterEach(cleanup)

const schema = defineSummary({
  labels: {
    empty: 'No data yet',
    errorDescription: 'Check your connection.',
    errorTitle: 'Could not load the summary',
    loading: 'Loading the summary',
    retry: 'Try again',
  },
  stats: [
    {
      caption: { alert: true, label: { one: 'overdue', other: 'overdue' } },
      icon: 'due',
      id: 'due',
      kind: 'days',
      label: { one: 'Due today', other: 'Due in {count} days' },
      noValue: 'No data',
    },
    {
      caption: {
        empty: 'none scheduled',
        format: 'dateTime',
        label: 'next one',
      },
      icon: 'calendar',
      id: 'hearings',
      kind: 'next',
      label: 'Hearings',
    },
    {
      caption: { format: 'amount', label: 'of the {value} budget' },
      format: 'amount',
      icon: 'cost',
      id: 'cost',
      kind: 'progress',
      label: 'Cost',
      progressLabel: 'Budget used',
    },
    {
      format: 'amount',
      icon: 'balance',
      id: 'result',
      kind: 'compare',
      label: 'Result',
      parts: [
        { id: 'income', label: 'In', tone: 'success' },
        { id: 'expenses', label: 'Out', tone: 'solid' },
      ],
      signed: true,
    },
  ],
  title: 'Summary',
})

const value: SummaryValue<typeof schema> = {
  cost: { caption: 1000, progress: { max: 1000, value: 1840 }, value: 1840 },
  due: {
    caption: 2,
    days: [
      { date: '2026-12-10', value: 3 },
      { date: '2026-12-11', value: null },
      { date: '2026-12-12', status: 'bad', value: 6 },
    ],
    value: 9,
  },
  hearings: { caption: '2026-12-12T01:00:00.000Z', value: 5 },
  result: { parts: { expenses: 31_860, income: 41_200 }, value: 9340 },
}

const now = new Date('2026-12-10T17:30:00.000Z')
const stat = (name: string) => within(screen.getByRole('region', { name }))

test('writes the number of each stat as the app passes it', () => {
  render(<Summary now={now} schema={schema} timeZone="UTC" value={value} />)

  expect(stat('Due in 3 days').getByText('9')).toBeTruthy()
  expect(stat('Cost').getByText('$1,840')).toBeTruthy()
  expect(stat('Cost').getByText('of the $1,000 budget')).toBeTruthy()
  expect(stat('Result').getByText('+$9,340')).toBeTruthy()
})

test('marks today, says when a day has no value and keeps a bad day short', () => {
  render(<Summary now={now} schema={schema} timeZone="UTC" value={value} />)
  const days = stat('Due in 3 days').getAllByRole('listitem')

  expect(days.map((day) => day.dataset.today)).toEqual([
    'true',
    'false',
    'false',
  ])
  expect(days[1]?.textContent).toContain('No data')
  expect(
    days.map((day) => day.querySelector<HTMLElement>('[style]')?.style.height),
  ).toEqual(['50%', '0%', '50%'])
})

test.each([
  ['UTC', 'Dec 12'],
  ['America/Sao_Paulo', 'Tomorrow'],
])('the day of an instant is the one of the zone %s', (timeZone, day) => {
  render(
    <Summary now={now} schema={schema} timeZone={timeZone} value={value} />,
  )

  expect(stat('Hearings').getByText(new RegExp(day))).toBeTruthy()
})

test('a caption with no value shows its empty text', () => {
  render(
    <Summary
      now={now}
      schema={schema}
      value={{ ...value, hearings: { caption: null, value: 0 } }}
    />,
  )

  expect(stat('Hearings').getByText('none scheduled')).toBeTruthy()
})

test('a progress over its maximum keeps the bar full and reads the real value', () => {
  render(<Summary now={now} schema={schema} value={value} />)
  const meter = stat('Cost').getByRole('meter', { name: 'Budget used' })

  expect(meter.getAttribute('aria-valuenow')).toBe('100')
  expect(meter.getAttribute('aria-valuetext')).toBe('$1,840')
})

test('compared parts share one scale', () => {
  render(<Summary now={now} schema={schema} value={value} />)

  expect(
    stat('Result')
      .getAllByRole('meter')
      .map((meter) => meter.getAttribute('aria-valuemax')),
  ).toEqual(['41200', '41200'])
})

test('loading wins over the error, and the error over the empty text', () => {
  const onRetry = mock(() => {})
  const { rerender } = render(
    <Summary error onRetry={onRetry} pending schema={schema} />,
  )
  expect(
    screen.getByRole('status', { name: 'Loading the summary' }),
  ).toBeTruthy()

  rerender(<Summary error onRetry={onRetry} schema={schema} />)
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(onRetry).toHaveBeenCalledTimes(1)
  expect(screen.queryByText('No data yet')).toBeNull()

  rerender(<Summary schema={schema} />)
  expect(screen.getByText('No data yet')).toBeTruthy()
})

import { afterEach, expect, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, render, screen, within } =
  await import('@testing-library/react')

const { AgentsStats1 } = await import('./agents-stats-1')

afterEach(cleanup)

const summary = {
  attention: {
    approvals: 3,
    questions: 1,
    waitingSince: '2026-12-10T15:30:00.000Z',
  },
  cost: { budget: 2500, spent: 1840 },
  runs: { running: 8, today: 342 },
  success: {
    days: [
      { date: '2026-12-08', failed: 0, succeeded: 0 },
      { date: '2026-12-09', failed: 20, succeeded: 80 },
      { date: '2026-12-10', failed: 5, succeeded: 95 },
    ],
    target: 0.95,
  },
  today: '2026-12-10',
}

const now = new Date('2026-12-10T17:30:00.000Z')
const stat = (name: string) => within(screen.getByRole('region', { name }))

test('what waits for a person adds approvals and questions', () => {
  render(<AgentsStats1 now={now} summary={summary} />)
  const attention = stat('Waiting for you')

  expect(attention.getByText('4')).toBeTruthy()
  expect(attention.getByText('oldest 2 hours ago')).toBeTruthy()
})

test('with nothing waiting there is no oldest request', () => {
  render(
    <AgentsStats1
      now={now}
      summary={{
        ...summary,
        attention: { ...summary.attention, approvals: 0, questions: 0 },
      }}
    />,
  )

  expect(stat('Waiting for you').queryByText(/oldest/)).toBeNull()
})

test('the success rate is the one of today', () => {
  render(<AgentsStats1 now={now} summary={summary} />)
  const success = stat('Success rate')

  expect(success.getByText('95%')).toBeTruthy()
  expect(success.getByText('5').parentElement?.textContent).toBe(
    '5failed today',
  )
})

test('a day under the target is shorter, and a day with no run says so', () => {
  render(<AgentsStats1 now={now} summary={summary} />)
  const days = stat('Success rate').getAllByRole('listitem')

  expect(
    days.map((day) => day.querySelector<HTMLElement>('[style]')?.style.height),
  ).toEqual(['0%', '50%', '100%'])
  expect(days[0]?.textContent).toContain('No runs')
})

test('before the first finished run of the day there is no rate', () => {
  render(
    <AgentsStats1 now={now} summary={{ ...summary, today: '2026-12-11' }} />,
  )

  expect(
    stat('Success rate').getByText('No runs', {
      selector: 'span:not(.sr-only)',
    }),
  ).toBeTruthy()
})

test('a cost over the budget keeps the bar full', () => {
  render(
    <AgentsStats1
      now={now}
      summary={{ ...summary, cost: { budget: 1000, spent: 1840 } }}
    />,
  )
  const meter = stat('Cost this month').getByRole('meter')

  expect(meter.getAttribute('aria-valuenow')).toBe('1000')
  expect(meter.getAttribute('aria-valuetext')).toBe('$1,840')
})

test('a cost with no budget has no bar', () => {
  render(
    <AgentsStats1 now={now} summary={{ ...summary, cost: { spent: 1840 } }} />,
  )

  expect(stat('Cost this month').queryByRole('meter')).toBeNull()
})

test('without a summary it says there is no data', () => {
  render(<AgentsStats1 />)

  expect(screen.getByText('No agent activity yet')).toBeTruthy()
})

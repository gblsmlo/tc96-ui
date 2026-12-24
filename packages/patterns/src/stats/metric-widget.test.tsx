import { afterEach, expect, test } from 'bun:test'

await import('./test/dom')

const { cleanup, render, screen } = await import('@testing-library/react')
const { MetricWidget } = await import('./metric-widget')

afterEach(cleanup)

const text = () => screen.getByRole('region').textContent

test('the label names the region', () => {
  render(<MetricWidget label="Total revenue" value={45231.89} />)

  expect(
    screen.getByRole('region', { name: 'Total revenue' }).textContent,
  ).toBe('Total revenue$45,231.89')
})

test('without a label the region takes its aria-label', () => {
  render(<MetricWidget aria-label="Revenue this month" value={45231.89} />)

  expect(
    screen.getByRole('region', { name: 'Revenue this month' }).textContent,
  ).toBe('$45,231.89')
})

test('in a row the value comes first and the label still names the region', () => {
  render(<MetricWidget label="Overdue tasks" layout="row" value="2" />)

  expect(
    screen.getByRole('region', { name: 'Overdue tasks' }).textContent,
  ).toBe('2Overdue tasks')
})

test('a number follows format and any other value stays as written', () => {
  const { rerender } = render(
    <MetricWidget
      aria-label="Uptime"
      format={{ maximumFractionDigits: 1, style: 'percent' }}
      value={0.999}
    />,
  )
  expect(text()).toBe('99.9%')

  rerender(<MetricWidget aria-label="Uptime" value="Not closed yet" />)
  expect(text()).toBe('Not closed yet')
})

test.each([
  [0.201, 'Up 20.10%'],
  [-0.043, 'Down 4.30%'],
  [0, 'No change 0.00%'],
])('a change of %p reads %p', (change, trend) => {
  render(<MetricWidget aria-label="Revenue" change={change} value="10" />)

  expect(text()).toBe(`10${trend}`)
})

test('trendLabels replaces the words of the trend', () => {
  render(
    <MetricWidget
      aria-label="Revenue"
      change={0.201}
      trendLabels={{ down: 'Fell', flat: 'Steady at', up: 'Rose' }}
      value="10"
    />,
  )

  expect(text()).toBe('10Rose 20.10%')
})

test.each(['column', 'row'] as const)('a %s draws every slot', (layout) => {
  render(
    <MetricWidget
      aside={<i data-testid="aside" />}
      changeLabel="On target"
      label="Revenue"
      layout={layout}
      trailing={<button type="button">Actions</button>}
      value="10"
    >
      Goal: 20
    </MetricWidget>,
  )

  expect(screen.getByRole('button', { name: 'Actions' })).toBeTruthy()
  expect(screen.getByTestId('aside')).toBeTruthy()
  expect(text()).toContain('On target')
  expect(text()).toEndWith('Goal: 20')
})

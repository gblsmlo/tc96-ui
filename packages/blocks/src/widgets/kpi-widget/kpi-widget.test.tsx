import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')

const { KpiWidget1 } = await import('./kpi-widget-1')

afterEach(cleanup)

test('each metric is written by its kind, with a trend only when it changed', () => {
  render(
    <KpiWidget1
      currency="USD"
      metrics={[
        { change: 0.084, id: 'mrr', kind: 'currency', name: 'MRR', value: 900 },
        { id: 'churn', kind: 'percent', name: 'Churn', value: 0.021 },
      ]}
    />,
  )
  const [mrr, churn] = screen.getAllByRole('listitem')

  expect(mrr?.textContent).toContain('$900.00')
  expect(mrr?.querySelector('[data-slot="trend-indicator"]')).not.toBeNull()
  expect(churn?.textContent).toContain('2.1%')
  expect(churn?.querySelector('[data-slot="trend-indicator"]')).toBeNull()
})

test('without metrics the empty state takes the place of the list', () => {
  render(<KpiWidget1 metrics={[]} />)

  expect(screen.queryByRole('list')).toBeNull()
  expect(screen.getByText('No metrics yet')).toBeTruthy()
})

test.each([
  ['KpiWidget1', (state: object) => <KpiWidget1 metrics={[]} {...state} />],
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

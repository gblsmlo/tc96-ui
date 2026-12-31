import { afterEach, expect, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, render, screen } = await import('@testing-library/react')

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

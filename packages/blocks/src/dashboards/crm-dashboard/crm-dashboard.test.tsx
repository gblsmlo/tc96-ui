import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')

const { CrmDashboard1 } = await import('./crm-dashboard-1')

afterEach(cleanup)

const none = { lossReasons: [], stages: [] }

const summary = {
  conversion: null,
  lost: { count: 0, valueCents: 0 },
  open: { count: 1, valueCents: 1_250_000 },
  won: { count: 11, valueCents: 6_200_000 },
}

test('the summary formats the amounts from cents and says when there is no conversion', () => {
  const { container } = render(
    <CrmDashboard1 {...none} currency="USD" summary={summary} />,
  )
  const card = (id: string) =>
    container.querySelector(`[data-metric="${id}"]`)?.textContent

  expect(card('open')).toContain('$12,500.00')
  expect(card('won')).toContain('$62,000.00')
  expect(card('conversion')).not.toContain('%')
})

test('a stage links to its leads only with an address', () => {
  render(
    <CrmDashboard1
      {...none}
      stages={[
        {
          count: 8,
          href: '/leads?stage=new',
          id: 'new',
          name: 'New',
          valueCents: 0,
        },
        { count: 1, id: 'closing', name: 'Closing', valueCents: 0 },
      ]}
    />,
  )
  expect(screen.getAllByRole('link').map((link) => link.textContent)).toEqual([
    'New',
  ])
})

test('it shows loading, then the error with a retry, then the empty state', () => {
  const onRetry = mock()
  const { container, rerender } = render(
    <CrmDashboard1 {...none} error onRetry={onRetry} pending />,
  )
  expect(container.querySelector('[aria-busy="true"]')).not.toBeNull()
  expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull()

  rerender(<CrmDashboard1 {...none} error onRetry={onRetry} />)
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(onRetry).toHaveBeenCalledTimes(1)
  expect(screen.queryByText('No leads in the funnel')).toBeNull()

  rerender(<CrmDashboard1 {...none} />)
  expect(screen.getByText('No leads in the funnel')).toBeTruthy()
})

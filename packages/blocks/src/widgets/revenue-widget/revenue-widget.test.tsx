import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')

const { RevenueWidget1 } = await import('./revenue-widget-1')

afterEach(cleanup)

test('each seller shows its position, amount and share', () => {
  render(
    <RevenueWidget1
      currency="USD"
      entries={[
        { amount: 420, id: 'ana', name: 'Ana', share: 0.42 },
        { amount: 310, id: 'bia', name: 'Bia', share: 0.31 },
      ]}
      range="30d"
    />,
  )
  const rows = screen.getAllByRole('listitem').map((row) => row.textContent)

  expect(rows[0]).toContain('Position 1')
  expect(rows[0]).toEndWith('Ana$420.0042%')
  expect(rows[1]).toEndWith('Bia$310.0031%')
})

test('the range stays on the page while there is nothing to rank', () => {
  render(<RevenueWidget1 entries={[]} range="7d" />)

  expect(screen.getByRole('combobox', { name: 'Period' })).toBeTruthy()
  expect(screen.getByText('No results in the period')).toBeTruthy()
})

test.each([
  [
    'RevenueWidget1',
    (state: object) => <RevenueWidget1 entries={[]} range="30d" {...state} />,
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

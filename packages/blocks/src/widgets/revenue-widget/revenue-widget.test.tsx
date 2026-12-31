import { afterEach, expect, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, render, screen } = await import('@testing-library/react')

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

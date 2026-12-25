import { afterEach, expect, test } from 'bun:test'

await import('../test/dom')

const { cleanup, render, screen, within } =
  await import('@testing-library/react')
const { AssetStatWidget, BalanceWidget } = await import('./index')

afterEach(cleanup)

test('the name and the symbol of an asset name its card', () => {
  render(<AssetStatWidget label="Rate" name="Zcash" symbol="ZEC" value={12} />)

  expect(screen.getByRole('region', { name: 'Zcash ZEC' }).textContent).toBe(
    'Zcash ZECRate$12.00',
  )
})

test('the balance takes an action in the header and names its chart', () => {
  render(
    <BalanceWidget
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

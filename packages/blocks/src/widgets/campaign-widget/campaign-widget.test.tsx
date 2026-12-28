import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')

const { CampaignWidget1 } = await import('./campaign-widget-1')

afterEach(cleanup)

test('each number is written by its kind, and one left out does not show', () => {
  const { container } = render(
    <CampaignWidget1
      currency="USD"
      numbers={{ contracts: 0, conversion: 0.107, spendCents: 155_000 }}
    />,
  )
  const valueOf = (id: string) =>
    container.querySelector(`[data-stat="${id}"] dd`)?.textContent

  expect(valueOf('contracts')).toBe('0')
  expect(valueOf('conversion')).toBe('10.7%')
  expect(valueOf('spend')).toBe('$1,550.00')
  expect(valueOf('leads')).toBeUndefined()
})

test('a campaign with no number says so', () => {
  render(<CampaignWidget1 />)
  expect(screen.getByText('No numbers yet')).toBeTruthy()
})

test('it shows its loading state, then its error with a retry', () => {
  const onRetry = mock()
  const { container, rerender } = render(<CampaignWidget1 error pending />)
  expect(container.querySelector('[aria-busy="true"]')).not.toBeNull()

  rerender(<CampaignWidget1 error onRetry={onRetry} />)
  expect(container.querySelector('[aria-busy="true"]')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(onRetry).toHaveBeenCalledTimes(1)
})

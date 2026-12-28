import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')

const { CampaignWidget1 } = await import('./campaign-widget-1')
const { CampaignWidget2 } = await import('./campaign-widget-2')

const blocks = [
  ['CampaignWidget1', CampaignWidget1],
  ['CampaignWidget2', CampaignWidget2],
] as const

afterEach(cleanup)

test.each(blocks)(
  '%s writes each number by its kind and leaves out a missing one',
  (_, Block) => {
    render(
      <Block
        currency="USD"
        numbers={{ contracts: 0, conversion: 0.107, spendCents: 155_000 }}
      />,
    )
    const figures = screen
      .getAllByRole('definition')
      .map((definition) => definition.textContent)

    expect(figures).toEqual(['0', '10.7%', '$1,550.00'])
    expect(screen.queryByText('Leads')).toBeNull()
  },
)

test.each(blocks)('%s says when the campaign has no number', (_, Block) => {
  render(<Block />)
  expect(screen.getByText('No numbers yet')).toBeTruthy()
})

test.each(blocks)(
  '%s shows its loading state, then its error with a retry',
  (_, Block) => {
    const onRetry = mock()
    const { container, rerender } = render(<Block error pending />)
    expect(container.querySelector('[aria-busy="true"]')).not.toBeNull()

    rerender(<Block error onRetry={onRetry} />)
    expect(container.querySelector('[aria-busy="true"]')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(onRetry).toHaveBeenCalledTimes(1)
  },
)

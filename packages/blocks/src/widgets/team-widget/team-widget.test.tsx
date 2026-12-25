import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')

const { TeamWidget1 } = await import('./team-widget-1')

afterEach(cleanup)

const profile = {
  id: 'ana',
  name: 'Ana Souza',
  role: 'Designer',
  stats: ['a', 'b', 'c', 'd'].map((id, value) => ({ id, label: id, value })),
}

test('a profile shows its first three stats', () => {
  render(<TeamWidget1 profile={profile} />)

  expect(
    screen
      .getByRole('region', { name: 'Ana Souza' })
      .querySelectorAll('[data-stat]'),
  ).toHaveLength(3)
})

test('each button is there only with its handler and sends the profile id', () => {
  const onFollow = mock()
  render(<TeamWidget1 onFollow={onFollow} profile={profile} />)
  expect(screen.queryByRole('button', { name: 'Message' })).toBeNull()

  fireEvent.click(screen.getByRole('button', { name: 'Follow' }))
  expect(onFollow).toHaveBeenCalledWith('ana')
})

test.each([['TeamWidget1', (state: object) => <TeamWidget1 {...state} />]])(
  '%s shows its loading state, then its error with a retry',
  (_, block) => {
    const onRetry = mock()
    const { container, rerender } = render(
      block({ error: true, pending: true }),
    )
    expect(container.querySelector('[aria-busy="true"]')).not.toBeNull()
    expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull()

    rerender(block({ error: true, onRetry }))
    expect(container.querySelector('[aria-busy="true"]')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(onRetry).toHaveBeenCalledTimes(1)
  },
)

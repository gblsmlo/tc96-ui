import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')

const { TeamDashboard1 } = await import('./team-dashboard-1')

afterEach(cleanup)

const none = { crew: [], forecast: [], queue: [] }

const queue = [
  { description: 'No checker after 2 PM', id: 'q1', title: 'Cover the shift' },
]

test('an item of the queue has a button only when something runs it', () => {
  const onAction = mock()
  const { rerender } = render(<TeamDashboard1 {...none} queue={queue} />)
  expect(screen.getByText('Cover the shift')).toBeTruthy()
  expect(screen.queryByRole('button')).toBeNull()

  rerender(<TeamDashboard1 {...none} onAction={onAction} queue={queue} />)
  fireEvent.click(
    screen.getByRole('button', { name: 'Resolve: Cover the shift' }),
  )
  expect(onAction).toHaveBeenCalledWith('q1')
})

test('each person shows the share of the shift that is covered', () => {
  render(
    <TeamDashboard1
      {...none}
      crew={[
        {
          coverage: 0.64,
          id: 'm1',
          name: 'Ana Souza',
          role: 'Checker',
          shift: 'Morning',
          status: { label: 'Partial' },
        },
      ]}
    />,
  )
  expect(
    screen
      .getByRole('progressbar', { name: 'Coverage of Ana Souza' })
      .getAttribute('aria-valuenow'),
  ).toBe('0.64')
  expect(screen.getByText('64%')).toBeTruthy()
})

test('it shows loading, then the error with a retry, then the empty state', () => {
  const onRetry = mock()
  const { container, rerender } = render(
    <TeamDashboard1 {...none} error onRetry={onRetry} pending />,
  )
  expect(container.querySelector('[aria-busy="true"]')).not.toBeNull()
  expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull()

  rerender(<TeamDashboard1 {...none} error onRetry={onRetry} />)
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(onRetry).toHaveBeenCalledTimes(1)
  expect(screen.queryByText('No schedules registered')).toBeNull()

  rerender(<TeamDashboard1 {...none} />)
  expect(screen.getByText('No schedules registered')).toBeTruthy()
})

import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')

const { RecordActivity1 } = await import('./record-activity-1')

afterEach(cleanup)

const events = [
  {
    action: 'approved the proposal',
    actor: 'Ana Souza',
    attachments: [{ id: 'proposal', label: 'proposal.pdf' }],
    id: 'approved',
    status: { label: 'Approved' },
    time: 'Today, 14:32',
  },
  {
    action: 'created the deal',
    actor: 'Bia Lima',
    id: 'created',
    time: 'Yesterday',
  },
]

test('each event shows who, what and when, with its attachments', () => {
  render(<RecordActivity1 events={events} />)

  expect(screen.getByRole('region', { name: 'Activity' })).toBeTruthy()
  expect(screen.getByRole('list', { name: 'Attachments' }).textContent).toBe(
    'proposal.pdf',
  )
  const rows = [...document.querySelectorAll('[data-event]')]
  expect(rows.map((row) => row.textContent)).toEqual([
    'Ana Souzaapproved the proposalApprovedToday, 14:32proposal.pdf',
    'Bia Limacreated the dealYesterday',
  ])
})

test('it shows loading, then the error with a retry, then the empty state', () => {
  const onRetry = mock()
  const { container, rerender } = render(
    <RecordActivity1 error events={[]} onRetry={onRetry} pending />,
  )
  expect(container.querySelector('[aria-busy="true"]')).not.toBeNull()
  expect(screen.queryByRole('button')).toBeNull()

  rerender(<RecordActivity1 error events={[]} onRetry={onRetry} />)
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(onRetry).toHaveBeenCalledTimes(1)
  expect(screen.queryByText('No activity yet')).toBeNull()

  rerender(<RecordActivity1 events={[]} />)
  expect(screen.getByText('No activity yet')).toBeTruthy()
})

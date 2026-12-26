import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')

const { Tasks3 } = await import('.')

afterEach(cleanup)

const task = {
  candidates: [
    {
      load: 0.44,
      person: { id: 'ana', label: 'Ana Souza' },
      reason: 'Did 4 similar tasks',
    },
  ],
  dueOn: '2026-12-29',
  estimate: null,
  id: 'retry',
  priority: 'high',
  project: 'Billing',
  proposedTo: null,
  title: 'Retry the charge',
} as const

test('choosing a person proposes the task, with the reason and the load in the name', async () => {
  const onAction = mock()
  render(<Tasks3 onAction={onAction} records={[task]} />)
  fireEvent.click(
    await screen.findByRole('button', {
      name: 'Propose Retry the charge to Ana Souza: Did 4 similar tasks, 44% busy',
    }),
  )
  expect(onAction).toHaveBeenCalledWith({
    event: 'propose',
    payload: { personId: 'ana', taskId: 'retry' },
    type: 'event',
  })
})

test('a proposed task says who it waits for and can be taken back', async () => {
  const onAction = mock()
  render(
    <Tasks3 onAction={onAction} records={[{ ...task, proposedTo: 'ana' }]} />,
  )
  expect(await screen.findByText('Proposed to Ana Souza')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Withdraw' }))
  expect(onAction).toHaveBeenCalledWith({
    event: 'withdraw',
    payload: { personId: 'ana', taskId: 'retry' },
    type: 'event',
  })
})

test('a task no one can take says so', async () => {
  render(<Tasks3 records={[{ ...task, candidates: [] }]} />)
  expect(await screen.findByText('No one with room for it')).toBeTruthy()
})

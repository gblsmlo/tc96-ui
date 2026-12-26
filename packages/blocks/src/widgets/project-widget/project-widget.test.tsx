import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')

const { ProjectWidget1 } = await import('./project-widget-1')
const { ProjectWidget2 } = await import('./project-widget-2')

afterEach(cleanup)

const update = {
  author: { id: 'ana', label: 'Ana Souza' },
  health: 'on-track',
  posted: '2 days ago',
  text: 'All good.',
} as const

test('the tasks speak up only when they disagree with the author', () => {
  const signal = { health: 'at-risk', reason: '3 blocked tasks' } as const
  const { rerender } = render(
    <ProjectWidget1 signal={signal} title="App" update={update} />,
  )
  expect(
    screen.getByText('The tasks point to At risk: 3 blocked tasks'),
  ).toBeTruthy()
  rerender(
    <ProjectWidget1
      signal={{ ...signal, health: 'on-track' }}
      title="App"
      update={update}
    />,
  )
  expect(screen.queryByText(/The tasks point to/)).toBeNull()
})

test('a project without an update says so', () => {
  render(<ProjectWidget1 title="App" update={null} />)
  expect(screen.getByText('No update yet')).toBeTruthy()
})

test('a blocked milestone says who it waits for and for how long', () => {
  const onMilestoneOpen = mock()
  render(
    <ProjectWidget2
      milestones={[
        {
          blocker: {
            days: 1,
            owner: { id: 'otavio', label: 'Otávio Reis' },
            reason: 'New policy',
          },
          date: 'Jan 8',
          id: 'store',
          label: 'Store approval',
          state: 'blocked',
        },
      ]}
      onMilestoneOpen={onMilestoneOpen}
      title="Milestones"
    />,
  )
  expect(screen.getByText('Waiting for Otávio Reis')).toBeTruthy()
  expect(screen.getByText('1 day')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Store approval' }))
  expect(onMilestoneOpen).toHaveBeenCalledWith('store')
})

test('only a milestone that needs someone has a badge, and every state is read', () => {
  const { container } = render(
    <ProjectWidget2
      milestones={[
        { date: 'Jan 8', id: 'a', label: 'Beta', state: 'on-track' },
        { date: 'Jan 9', id: 'b', label: 'Launch', state: 'at-risk' },
      ]}
      title="Milestones"
    />,
  )
  expect(screen.getByText('On track')).toBeTruthy()
  const badges = [...container.querySelectorAll('[data-slot="badge"]')]
  expect(badges.map((badge) => badge.textContent)).toEqual(['At risk'])
})

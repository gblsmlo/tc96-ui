import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')

const { GamificationWidget1 } = await import('./gamification-widget-1')
const { GamificationWidget2 } = await import('./gamification-widget-2')
const { GamificationWidget3 } = await import('./gamification-widget-3')
const { GamificationWidget4 } = await import('./gamification-widget-4')
const { GamificationWidget5 } = await import('./gamification-widget-5')
const { GamificationWidget6 } = await import('./gamification-widget-6')

afterEach(cleanup)

const rows = () => screen.getAllByRole('listitem').map((row) => row.textContent)

test('XP past the target fills the meter and leaves nothing to earn', () => {
  render(
    <GamificationWidget2
      level={4}
      title="Progress"
      xp={{ current: 300, target: 250, total: 1050 }}
    />,
  )

  expect(
    screen
      .getByRole('meter', { name: 'Progress to level 5' })
      .getAttribute('aria-valuenow'),
  ).toBe('250')
  expect(screen.getByText('1,050 XP in total')).toBeTruthy()
  expect(screen.getByText('0 XP to level 5.')).toBeTruthy()
})

test('open quests come first and only they show progress', () => {
  render(
    <GamificationWidget5
      quests={[
        { done: true, icon: null, id: 'first', label: 'First step' },
        {
          done: false,
          icon: null,
          id: 'streak',
          label: '5 days',
          progress: { current: 2, target: 5 },
        },
      ]}
      title="Quests"
    />,
  )

  expect(rows()).toEqual(['5 days2/5x', 'First stepDone'])
  expect(screen.getAllByRole('meter')).toHaveLength(1)
})

test('an action takes the place of the counts in the header', () => {
  const achievements = [
    { detail: 'One', icon: null, id: 'one', label: 'One', unlocked: true },
    {
      detail: 'Five days',
      icon: null,
      id: 'two',
      label: 'Two',
      progress: { current: 2, target: 5 },
      unlocked: false,
    },
  ]
  const { rerender } = render(
    <GamificationWidget1 achievements={achievements} title="Achievements" />,
  )
  expect(screen.getByText('1 of 2')).toBeTruthy()
  expect(rows()).toEqual(['OneOneunlocked', 'TwoFive days2/5locked'])

  rerender(
    <GamificationWidget1
      achievements={achievements}
      action={<button type="button">See all</button>}
      title="Achievements"
    />,
  )
  expect(screen.queryByText('1 of 2')).toBeNull()
  expect(screen.getByRole('button').textContent).toBe('See all')
})

test('each day of the streak says whether it was active and which is today', () => {
  render(
    <GamificationWidget6
      days={1}
      title="Streak"
      week={[
        { active: false, id: 'fri', label: 'Fri' },
        { active: true, id: 'sat', label: 'Sat', today: true },
      ]}
    />,
  )

  expect(screen.getByText('day in a row')).toBeTruthy()
  expect(rows()).toEqual(['Fri: no study', 'Sat, today: studied'])
})

test('the HUD shows only the pills it has a number for', () => {
  const xp = { current: 180, target: 250, total: 930 }
  const { rerender } = render(<GamificationWidget4 level={4} xp={xp} />)
  const hud = screen.getByRole('region', { name: 'Progress' })
  expect(hud.querySelector('[data-slot^="hud-"]')).toBeNull()

  rerender(
    <GamificationWidget4
      achievements={{ total: 3, unlocked: 1 }}
      level={4}
      streakDays={0}
      xp={xp}
    />,
  )
  expect(hud.querySelector('[data-slot="hud-streak"]')?.textContent).toBe(
    '0 days in a row',
  )
  expect(hud.querySelector('[data-slot="hud-achievements"]')?.textContent).toBe(
    '1/3 achievements',
  )
})

test('a footer with no score yet draws an empty ring and says nothing of it', () => {
  const { container, rerender } = render(
    <GamificationWidget3
      metrics={[]}
      score={{ display: '86%', max: 100, srLabel: 'correct', value: 86 }}
    />,
  )
  expect(container.textContent).toBe('86% correct')

  rerender(
    <GamificationWidget3
      metrics={[]}
      score={{ display: '-', max: 100, srLabel: 'correct', value: null }}
    />,
  )
  expect(container.textContent).toBe('-')
  expect(container.querySelector('[data-empty="true"]')).not.toBeNull()
})

test.each([
  [
    'GamificationWidget1',
    (state: object) => (
      <GamificationWidget1 achievements={[]} title="Title" {...state} />
    ),
  ],
  [
    'GamificationWidget2',
    (state: object) => <GamificationWidget2 title="Title" {...state} />,
  ],
  [
    'GamificationWidget3',
    (state: object) => <GamificationWidget3 metrics={[]} {...state} />,
  ],
  [
    'GamificationWidget4',
    (state: object) => <GamificationWidget4 {...state} />,
  ],
  [
    'GamificationWidget5',
    (state: object) => (
      <GamificationWidget5 quests={[]} title="Title" {...state} />
    ),
  ],
  [
    'GamificationWidget6',
    (state: object) => (
      <GamificationWidget6 days={0} title="Title" week={[]} {...state} />
    ),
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

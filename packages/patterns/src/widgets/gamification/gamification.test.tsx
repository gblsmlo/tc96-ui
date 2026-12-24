import { afterEach, expect, test } from 'bun:test'

await import('../test/dom')

const { cleanup, render, screen } = await import('@testing-library/react')
const {
  AchievementsWidget,
  LevelWidget,
  ProgressFooter,
  ProgressHud,
  QuestsWidget,
  StreakWidget,
} = await import('./index')

afterEach(cleanup)

const rows = () => screen.getAllByRole('listitem').map((row) => row.textContent)

test('XP past the target fills the meter and leaves nothing to earn', () => {
  render(
    <LevelWidget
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
  expect(screen.getByText('0 XP').parentElement?.textContent).toBe(
    '0 XP to level 5.',
  )
})

test('open quests come first and only they show progress', () => {
  render(
    <QuestsWidget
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

  expect(rows()).toEqual(['5 days2/5x', 'First stepCompleted'])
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
    <AchievementsWidget achievements={achievements} title="Achievements" />,
  )
  expect(screen.getByText('1 of 2')).toBeTruthy()
  expect(rows()).toEqual(['OneOneunlocked', 'TwoFive days2/5locked'])

  rerender(
    <AchievementsWidget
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
    <StreakWidget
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
  const { rerender } = render(
    <ProgressHud aria-label="Progress" level={4} xp={xp} />,
  )
  const hud = screen.getByRole('region', { name: 'Progress' })
  expect(hud.querySelector('[data-slot^="hud-"]')).toBeNull()

  rerender(
    <ProgressHud
      achievements={{ total: 3, unlocked: 1 }}
      aria-label="Progress"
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
    <ProgressFooter
      metrics={[]}
      score={{ display: '86%', max: 100, srLabel: 'correct', value: 86 }}
    />,
  )
  expect(container.textContent).toBe('86% correct')

  rerender(
    <ProgressFooter
      metrics={[]}
      score={{ display: '-', max: 100, srLabel: 'correct', value: null }}
    />,
  )
  expect(container.textContent).toBe('-')
  expect(container.querySelector('[data-empty="true"]')).not.toBeNull()
})

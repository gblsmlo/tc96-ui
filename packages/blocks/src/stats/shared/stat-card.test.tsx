import { afterEach, expect, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')

const { StatCard } = await import('./stat-card')

afterEach(cleanup)

const card = { format: { style: 'decimal' as const }, icon: null, id: 'open' }

test('the trigger is named by the label, and the caption stays out of the panel', () => {
  render(
    <StatCard {...card} caption="2 overdue" label="Deadlines" value={14}>
      <span>drawing</span>
    </StatCard>,
  )
  const trigger = screen.getByRole('button', { name: 'Deadlines' })
  expect(trigger.getAttribute('aria-expanded')).toBe('false')

  fireEvent.click(trigger)

  expect(trigger.getAttribute('aria-expanded')).toBe('true')
  const panel = screen
    .getByText('drawing')
    .closest('[data-slot=collapsible-panel]')
  expect(panel?.textContent).toBe('drawing')
  expect(trigger.getAttribute('aria-controls')).toBe(panel?.id ?? '')
})

test('a stat with nothing to draw has no trigger', () => {
  render(
    <StatCard {...card} label="Deadlines" value={14}>
      {null}
    </StatCard>,
  )

  expect(screen.queryByRole('button')).toBeNull()
})

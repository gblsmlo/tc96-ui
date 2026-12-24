import { afterEach, expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { cleanup, render, within } = await import('@testing-library/react')
const { RepeatIcon } = await import('@phosphor-icons/react')
const { ScheduleProperty } = await import('./schedule-property')
const { emptyScheduleValue } = await import('./schedule-value')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

const ignore = () => undefined
const schedule = {
  ariaLabel: 'Date',
  value: {
    ...emptyScheduleValue,
    allDay: false,
    endTime: '16:00',
    frequency: 'weekly',
    from: new Date(2026, 9, 26),
    startTime: '14:00',
  },
}

const shapesIn = (element: Element) =>
  [...element.querySelectorAll('svg')].map((icon) => icon.innerHTML)

test('the repetition is in the name and is an icon in the value', () => {
  const trigger = draw(
    <ScheduleProperty {...schedule} onValueChange={ignore} />,
  ).getByRole('button', { name: 'Date: Oct 26 · 14:00 – 16:00 · Weekly' })
  const repeat = render(<RepeatIcon />).container.querySelector('svg')

  expect(trigger.textContent).toBe('Oct 26 · 14:00 – 16:00')
  expect(shapesIn(trigger)).toContain(repeat?.innerHTML ?? 'no icon')
})

test('is a named image without a handler or with read only', () => {
  for (const element of [
    <ScheduleProperty {...schedule} key="none" />,
    <ScheduleProperty
      {...schedule}
      key="wins"
      onValueChange={ignore}
      readOnly
    />,
  ]) {
    const view = draw(element)
    expect(
      view.getByRole('img', { name: 'Date: Oct 26 · 14:00 – 16:00 · Weekly' }),
    ).toBeDefined()
    expect(view.queryByRole('button')).toBeNull()
    cleanup()
  }
})

test('the display label replaces the day and the time, not the repetition', () => {
  expect(
    draw(<ScheduleProperty {...schedule} displayLabel="Oct 26" />).getByRole(
      'img',
      { name: 'Date: Oct 26 · Weekly' },
    ).textContent,
  ).toBe('Oct 26')
})

test('an all-day value shows the day alone, and no day the fallback', () => {
  const draws = (value: typeof emptyScheduleValue) => {
    const trigger = draw(
      <ScheduleProperty
        ariaLabel="Date"
        labels={{ fallback: 'No deadline' }}
        onValueChange={ignore}
        value={value}
      />,
    ).getByRole('button')
    const drawn = [trigger.getAttribute('aria-label'), trigger.dataset.empty]
    cleanup()
    return drawn
  }

  expect(draws({ ...emptyScheduleValue, from: new Date(2026, 9, 28) })).toEqual(
    ['Date: Oct 28', undefined],
  )
  expect(draws(emptyScheduleValue)).toEqual(['Date: No deadline', 'true'])
})

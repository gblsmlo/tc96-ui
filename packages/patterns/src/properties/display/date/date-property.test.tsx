import { afterEach, expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { cleanup, render, within } = await import('@testing-library/react')
const { DateProperty } = await import('./date-property')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

const ignore = () => undefined
const date = {
  ariaLabel: 'Due',
  labels: { fallback: 'No date' },
  timeZone: 'UTC',
  value: '2026-06-19T12:00:00.000Z',
}

test('is a named image without a handler and a named button with one', () => {
  const readOnly = draw(<DateProperty {...date} />)
  expect(readOnly.getByRole('img', { name: 'Due: Jun 19' })).toBeDefined()
  expect(readOnly.queryByRole('button')).toBeNull()
  cleanup()

  const trigger = draw(
    <DateProperty {...date} onValueChange={ignore} />,
  ).getByRole('button', { name: 'Due: Jun 19' })
  expect(trigger.textContent).toBe('Jun 19')
  expect(trigger.getAttribute('aria-haspopup')).toBe('dialog')
})

test('read only wins over the handler, and disabled blocks the calendar', () => {
  expect(
    draw(
      <DateProperty {...date} onValueChange={ignore} readOnly />,
    ).queryByRole('button'),
  ).toBeNull()
  cleanup()

  expect(
    draw(<DateProperty {...date} disabled onValueChange={ignore} />)
      .getByRole('button')
      .hasAttribute('disabled'),
  ).toBe(true)
})

test('without a date the fallback is shown as empty', () => {
  expect(
    draw(<DateProperty {...date} value={null} />).getByRole('img', {
      name: 'Due: No date',
    }).dataset.empty,
  ).toBe('true')
  cleanup()

  expect(
    draw(
      <DateProperty {...date} onValueChange={ignore} value={null} />,
    ).getByRole('button', { name: 'Due: No date' }).dataset.empty,
  ).toBe('true')
})

test('only a value with a tooltip is a tab stop', () => {
  const tabStop = (element: ReactElement) => {
    const stop = draw(element).getByRole('img').getAttribute('tabindex')
    cleanup()
    return stop
  }

  expect(tabStop(<DateProperty {...date} tooltip />)).toBe('0')
  expect(tabStop(<DateProperty {...date} />)).toBeNull()
  expect(tabStop(<DateProperty {...date} tooltip value={null} />)).toBeNull()
})

test('an overdue date is marked and gains no word', () => {
  for (const props of [{ onValueChange: ignore }, {}, { tooltip: true }]) {
    const { container } = render(
      <DateProperty {...date} {...props} isOverdue />,
    )
    expect(container.querySelector('[data-overdue]')?.textContent).toBe(
      'Jun 19',
    )
    cleanup()

    expect(
      render(<DateProperty {...date} {...props} />).container.querySelector(
        '[data-overdue]',
      ),
    ).toBeNull()
    cleanup()
  }
})

test('the display label replaces the date in the text and in the name', () => {
  expect(
    draw(
      <DateProperty {...date} displayLabel="Jun 19 · overdue" isOverdue />,
    ).getByRole('img', { name: 'Due: Jun 19 · overdue' }).textContent,
  ).toBe('Jun 19 · overdue')
})

import { afterEach, expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { cleanup, render, within } = await import('@testing-library/react')
const { DateRangeProperty } = await import('./date-range-property')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

const ignore = () => undefined
const from = new Date(2026, 2, 2)
const to = new Date(2026, 3, 15)
const period = {
  ariaLabel: 'Period',
  labels: { fallback: 'No period', from: 'From', until: 'Until' },
  value: { from, to },
}

const textOf = (element: ReactElement) => {
  const text = render(element).container.textContent
  cleanup()
  return text
}

test('writes both ends, or the end it has with its label', () => {
  expect(textOf(<DateRangeProperty {...period} />)).toBe('Mar 2 – Apr 15')
  expect(
    textOf(<DateRangeProperty {...period} value={{ from, to: undefined }} />),
  ).toBe('From Mar 2')
  expect(
    textOf(<DateRangeProperty {...period} value={{ from: undefined, to }} />),
  ).toBe('Until Apr 15')
})

test('the display label replaces a period, never the fallback', () => {
  expect(
    textOf(<DateRangeProperty {...period} displayLabel="Second quarter" />),
  ).toBe('Second quarter')

  const { container } = render(
    <DateRangeProperty
      {...period}
      displayLabel="Second quarter"
      value={undefined}
    />,
  )
  expect(container.textContent).toBe('No period')
  expect(container.querySelector('[data-empty="true"]')).not.toBeNull()
})

test('is a button only with a handler and without read only', () => {
  const names = (element: ReactElement) => {
    const buttons = draw(element)
      .queryAllByRole('button')
      .map((button) => button.getAttribute('aria-label'))
    cleanup()
    return buttons
  }

  expect(names(<DateRangeProperty {...period} />)).toEqual([])
  expect(
    names(<DateRangeProperty {...period} onValueChange={ignore} readOnly />),
  ).toEqual([])
  expect(
    names(<DateRangeProperty {...period} onValueChange={ignore} />),
  ).toEqual(['Period: Mar 2 – Apr 15'])
})

test('disabled blocks the calendar', () => {
  expect(
    draw(<DateRangeProperty {...period} disabled onValueChange={ignore} />)
      .getByRole('button')
      .hasAttribute('disabled'),
  ).toBe(true)
})

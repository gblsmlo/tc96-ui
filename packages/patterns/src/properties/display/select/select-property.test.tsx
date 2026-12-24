import { afterEach, expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { cleanup, render, within } = await import('@testing-library/react')
const { SelectProperty } = await import('./select-property')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

const ignore = () => undefined
const Glyph = () => <svg data-testid="glyph" />
const select = {
  ariaLabel: 'Kind',
  options: [
    { icon: Glyph, label: 'Meeting', value: 'meeting' },
    { label: 'Call', value: 'call' },
  ],
  placeholder: 'Pick a kind',
  value: 'call',
}

test('is a named image without a handler and a named list with one', () => {
  const readOnly = draw(<SelectProperty {...select} />)
  expect(readOnly.getByRole('img', { name: 'Kind: Call' })).toBeDefined()
  expect(readOnly.queryByRole('combobox')).toBeNull()
  cleanup()

  expect(
    draw(<SelectProperty {...select} action={ignore} />).getByRole('combobox', {
      name: 'Kind: Call',
    }),
  ).toBeDefined()
})

test('read only wins over the handler', () => {
  expect(
    draw(
      <SelectProperty {...select} onValueChange={ignore} readOnly />,
    ).queryByRole('combobox'),
  ).toBeNull()
})

test('disabled keeps the list closed', () => {
  expect(
    draw(<SelectProperty {...select} disabled onValueChange={ignore} />)
      .getByRole('combobox')
      .hasAttribute('disabled'),
  ).toBe(true)
})

test('draws the icon of the option, and none when it has none', () => {
  expect(
    draw(<SelectProperty {...select} value="meeting" />).getByTestId('glyph'),
  ).toBeDefined()
  cleanup()

  expect(draw(<SelectProperty {...select} />).queryByTestId('glyph')).toBeNull()
})

test('without a value the placeholder is shown as empty', () => {
  const { container } = render(<SelectProperty {...select} value={null} />)
  const surface = container.querySelector<HTMLElement>(
    '[data-slot="property-surface"]',
  )

  expect(surface?.textContent).toBe('Pick a kind')
  expect(surface?.dataset.empty).toBe('true')
})

test('a value outside the options shows the fallback', () => {
  const { container } = render(
    <SelectProperty
      ariaLabel="Kind"
      labels={{ fallback: 'Unknown' }}
      options={select.options}
      value="gone"
    />,
  )

  expect(container.textContent).toBe('Unknown')
})

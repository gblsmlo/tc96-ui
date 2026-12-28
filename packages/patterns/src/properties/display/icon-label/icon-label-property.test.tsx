import { afterEach, expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { cleanup, render, within } = await import('@testing-library/react')
const { IconLabelProperty } = await import('./icon-label-property')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

const Glyph = ({ ...props }) => <svg {...props} />

const surface = () => {
  const found = document.querySelector<HTMLElement>(
    '[data-slot="property-surface"]',
  )
  if (!found) throw new Error('No surface was drawn.')
  return found
}

test('a label makes it a named image, and without one it is text', () => {
  expect(
    draw(<IconLabelProperty ariaLabel="Source" label="Manual" />).getByRole(
      'img',
      { name: 'Source: Manual' },
    ).textContent,
  ).toBe('Manual')
  cleanup()

  const view = draw(<IconLabelProperty label="Manual" />)
  expect(view.queryByRole('img')).toBeNull()
  expect(view.getByText('Manual')).toBeDefined()
})

test('the icon is hidden from assistive technology', () => {
  draw(<IconLabelProperty icon={Glyph} label="Manual" />)
  const icon = surface().querySelector('svg')

  expect(icon?.getAttribute('data-slot')).toBe('property-icon')
  expect(icon?.getAttribute('aria-hidden')).toBe('true')
})

test('the leading content comes before the icon', () => {
  draw(
    <IconLabelProperty
      icon={Glyph}
      label="Manual"
      leading={<i data-slot="leading" />}
    />,
  )

  expect(
    [...surface().querySelectorAll('[data-slot]')].map((part) =>
      part.getAttribute('data-slot'),
    ),
  ).toEqual(['leading', 'property-icon'])
})

test('muted marks the value as empty', () => {
  draw(<IconLabelProperty label="No source" muted />)

  expect(surface().dataset.empty).toBe('true')
})

test('with trailing content the label names a group', () => {
  const group = draw(
    <IconLabelProperty
      ariaLabel="Source"
      label="Manual"
      trailing={<button type="button">Remove</button>}
    />,
  ).getByRole('group', { name: 'Source: Manual' })

  expect(within(group).getByRole('button', { name: 'Remove' })).toBeDefined()
})

test('trailing content waits for hover on a plain value and always shows on a badge', () => {
  const remove = <button type="button">Remove</button>
  draw(<IconLabelProperty label="Manual" trailing={remove} variant="plain" />)
  expect(
    surface().querySelector('[data-slot="property-trailing"] button'),
  ).not.toBeNull()
  expect(surface().hasAttribute('data-hover-reveal')).toBe(true)
  cleanup()

  const view = draw(<IconLabelProperty label="Manual" trailing={remove} />)
  expect(view.getByRole('button', { name: 'Remove' })).toBeDefined()
  expect(surface().querySelector('[data-slot="property-trailing"]')).toBeNull()
  expect(surface().hasAttribute('data-hover-reveal')).toBe(false)
})

test('a rendered button or link keeps its role and takes the name', () => {
  const button = draw(
    <IconLabelProperty
      ariaLabel="Source"
      label="Manual"
      render={<button type="button" />}
    />,
  )
  expect(button.getByRole('button', { name: 'Source: Manual' })).toBe(surface())
  cleanup()

  const link = draw(
    <IconLabelProperty
      ariaLabel="Source"
      label="Manual"
      render={(props) => (
        <a {...props} href="#manual">
          {props.children}
        </a>
      )}
    />,
  )
  expect(link.getByRole('link', { name: 'Source: Manual' })).toBe(surface())
})

import { afterEach, expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { cleanup, render, within } = await import('@testing-library/react')
const { PersonProperty } = await import('./person-property')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

const ignore = () => undefined
const options = [
  { label: 'Gabriel Melo', value: 'gabriel' },
  { fallback: 'XY', label: 'Bia Costa', value: 'bia' },
]
const person = {
  ariaLabel: 'Owner',
  options,
  placeholder: 'No owner',
  value: 'gabriel',
}

const initials = () =>
  document.querySelector('[data-slot="avatar-fallback"]')?.textContent

test('is a named image without a handler and a named list with one', () => {
  const readOnly = draw(<PersonProperty {...person} />)
  expect(
    readOnly.getByRole('img', { name: 'Owner: Gabriel Melo' }),
  ).toBeDefined()
  expect(readOnly.queryByRole('combobox')).toBeNull()
  cleanup()

  const editable = draw(<PersonProperty {...person} onValueChange={ignore} />)
  expect(
    editable.getByRole('combobox', { name: 'Owner: Gabriel Melo' }),
  ).toBeDefined()
  expect(editable.queryByRole('img')).toBeNull()
})

test('read only wins over the handler, and disabled keeps the list closed', () => {
  expect(
    draw(
      <PersonProperty {...person} onValueChange={ignore} readOnly />,
    ).queryByRole('combobox'),
  ).toBeNull()
  cleanup()

  expect(
    draw(<PersonProperty {...person} disabled onValueChange={ignore} />)
      .getByRole('combobox')
      .hasAttribute('disabled'),
  ).toBe(true)
})

test('without a person the placeholder is the value and the name', () => {
  const value = draw(<PersonProperty {...person} value={null} />).getByRole(
    'img',
    { name: 'Owner: No owner' },
  )

  expect(value.textContent).toBe('No owner')
  expect(value.dataset.empty).toBe('true')
})

test('the avatar alone keeps the name for assistive technology', () => {
  const trigger = draw(
    <PersonProperty {...person} display="avatar" onValueChange={ignore} />,
  ).getByRole('combobox', { name: 'Owner: Gabriel Melo' })

  expect(trigger.textContent).not.toContain('Gabriel Melo')
  cleanup()

  expect(
    draw(
      <PersonProperty {...person} display="avatar" value={null} />,
    ).getByRole('img', { name: 'Owner: No owner' }),
  ).toBeDefined()
})

test('the avatar shows one letter, of the fallback when there is one', () => {
  draw(<PersonProperty {...person} />)
  expect(initials()).toBe('G')
  cleanup()

  draw(<PersonProperty {...person} avatarSize="sm" value="bia" />)
  expect(initials()).toBe('X')
})

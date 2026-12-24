import { afterEach, expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { cleanup, render, within } = await import('@testing-library/react')
const { PhoneProperty } = await import('./phone-property')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

const ignore = () => undefined
const contact = {
  ariaLabel: 'Phones',
  labels: { add: 'Add', remove: 'Remove' },
  placeholder: 'None',
  value: ['+5511987654321', '+351912345678'],
}

test('the add button writes the placeholder only while it is empty', () => {
  const empty = draw(
    <PhoneProperty {...contact} onValueChange={ignore} value={[]} />,
  ).getByRole('button', { name: 'Add' })
  expect(empty.textContent).toBe('None')
  expect(empty.dataset.empty).toBe('true')
  cleanup()

  const filled = draw(
    <PhoneProperty {...contact} onValueChange={ignore} />,
  ).getByRole('button', { name: 'Add' })
  expect(filled.textContent).toBe('')
  expect(filled.hasAttribute('data-empty')).toBe(false)
})

test('is read only without a handler, and read only wins over one', () => {
  for (const element of [
    <PhoneProperty {...contact} key="none" />,
    <PhoneProperty {...contact} key="wins" onValueChange={ignore} readOnly />,
  ]) {
    const view = draw(element)
    expect(view.getByText('+55 11 98765 4321')).toBeDefined()
    expect(view.queryByRole('button')).toBeNull()
    cleanup()
  }
})

test('read only without a value says so', () => {
  expect(
    draw(<PhoneProperty {...contact} value={[]} />).getByText('None').dataset
      .empty,
  ).toBe('true')
})

test('addDisabled takes the add button and keeps each remove', () => {
  const view = draw(
    <PhoneProperty {...contact} addDisabled onValueChange={ignore} />,
  )

  expect(view.queryByRole('button', { name: 'Add' })).toBeNull()
  expect(
    view
      .getAllByRole('button')
      .map((button) => [
        button.getAttribute('aria-label'),
        button.hasAttribute('disabled'),
      ]),
  ).toEqual([
    ['Remove +55 11 98765 4321', false],
    ['Remove +351 912 345 678', false],
  ])
})

test('disabled blocks every button', () => {
  const buttons = draw(
    <PhoneProperty {...contact} disabled onValueChange={ignore} />,
  ).getAllByRole('button')

  expect(buttons).toHaveLength(3)
  expect(buttons.every((button) => button.hasAttribute('disabled'))).toBe(true)
})

test('the list trigger names the first value and how many are left', () => {
  const trigger = draw(
    <PhoneProperty
      {...contact}
      display="trigger"
      onValueChange={ignore}
      variant="badge"
    />,
  ).getByRole('button', { name: 'Phones: +55 11 98765 4321 +1' })
  expect(trigger.dataset.variant).toBe('badge')
  cleanup()

  const empty = draw(
    <PhoneProperty
      {...contact}
      display="trigger"
      onValueChange={ignore}
      value={[]}
    />,
  ).getByRole('button', { name: 'Phones' })
  expect(empty.textContent).toBe('None')
  expect(empty.dataset.empty).toBe('true')
})

test('a value that is not a number shows as it is', () => {
  expect(
    draw(<PhoneProperty {...contact} value={['ext 204']} />).getByText(
      'ext 204',
    ),
  ).toBeDefined()
})

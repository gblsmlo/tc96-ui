import { afterEach, expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { cleanup, render, within } = await import('@testing-library/react')
const { EmailProperty } = await import('./email-property')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

const ignore = () => undefined
const contact = {
  ariaLabel: 'Emails',
  labels: { add: 'Add', remove: 'Remove' },
  placeholder: 'None',
  value: ['ana@example.com', 'bia@example.com'],
}

test('the add button writes the placeholder only while it is empty', () => {
  const empty = draw(
    <EmailProperty {...contact} onValueChange={ignore} value={[]} />,
  ).getByRole('button', { name: 'Add' })
  expect(empty.textContent).toBe('None')
  expect(empty.dataset.empty).toBe('true')
  cleanup()

  const filled = draw(
    <EmailProperty {...contact} onValueChange={ignore} />,
  ).getByRole('button', { name: 'Add' })
  expect(filled.textContent).toBe('')
  expect(filled.hasAttribute('data-empty')).toBe(false)
})

test('is read only without a handler, and read only wins over one', () => {
  for (const element of [
    <EmailProperty {...contact} key="none" />,
    <EmailProperty {...contact} key="wins" onValueChange={ignore} readOnly />,
  ]) {
    const view = draw(element)
    expect(view.getByText('ana@example.com')).toBeDefined()
    expect(view.queryByRole('button')).toBeNull()
    cleanup()
  }
})

test('read only without a value says so', () => {
  expect(
    draw(<EmailProperty {...contact} value={[]} />).getByText('None').dataset
      .empty,
  ).toBe('true')
})

test('addDisabled takes the add button and keeps each remove', () => {
  const view = draw(
    <EmailProperty {...contact} addDisabled onValueChange={ignore} />,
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
    ['Remove ana@example.com', false],
    ['Remove bia@example.com', false],
  ])
})

test('disabled blocks every button', () => {
  const buttons = draw(
    <EmailProperty {...contact} disabled onValueChange={ignore} />,
  ).getAllByRole('button')

  expect(buttons).toHaveLength(3)
  expect(buttons.every((button) => button.hasAttribute('disabled'))).toBe(true)
})

test('the list trigger names the first value and how many are left', () => {
  const trigger = draw(
    <EmailProperty
      {...contact}
      display="trigger"
      onValueChange={ignore}
      variant="badge"
    />,
  ).getByRole('button', { name: 'Emails: ana@example.com +1' })
  expect(trigger.dataset.variant).toBe('badge')
  cleanup()

  const empty = draw(
    <EmailProperty
      {...contact}
      display="trigger"
      onValueChange={ignore}
      value={[]}
    />,
  ).getByRole('button', { name: 'Emails' })
  expect(empty.textContent).toBe('None')
  expect(empty.dataset.empty).toBe('true')
})

test('marks the editing mode of the row', () => {
  const row = draw(
    <EmailProperty {...contact} editing="inline" onValueChange={ignore} />,
  ).getByRole('group', { name: 'Emails' })

  expect(row.dataset.slot).toBe('email-property')
  expect(row.dataset.editing).toBe('inline')
})

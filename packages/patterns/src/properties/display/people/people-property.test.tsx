import { afterEach, expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { cleanup, render, within } = await import('@testing-library/react')
const { PeopleProperty } = await import('./people-property')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

const ignore = () => undefined
const people = {
  ariaLabel: 'Attendees',
  options: [
    { label: 'Bruno Lima', value: 'bruno' },
    { label: 'Ana Souza', value: 'ana' },
  ],
  placeholder: 'Invite',
  value: ['bruno'],
}

test('the add button writes the placeholder only while it is empty', () => {
  const empty = draw(
    <PeopleProperty {...people} onValueChange={ignore} value={[]} />,
  ).getByRole('button', { name: 'Invite' })
  expect(empty.textContent).toBe('Invite')
  expect(empty.dataset.empty).toBe('true')
  cleanup()

  const filled = draw(
    <PeopleProperty
      {...people}
      labels={{ add: 'Add person' }}
      onValueChange={ignore}
    />,
  ).getByRole('button', { name: 'Add person' })
  expect(filled.textContent).toBe('')
})

test('read only keeps the people and drops the controls', () => {
  const view = draw(
    <PeopleProperty {...people} onValueChange={ignore} readOnly />,
  )
  expect(view.getByText('Bruno Lima')).toBeDefined()
  expect(view.queryByRole('button')).toBeNull()
  cleanup()

  expect(
    draw(<PeopleProperty {...people} value={[]} />).getByText('Invite'),
  ).toBeDefined()
})

test('disabled blocks adding and removing', () => {
  const view = draw(
    <PeopleProperty
      {...people}
      disabled
      labels={{ add: 'Add person', remove: 'Remove' }}
      onValueChange={ignore}
    />,
  )

  expect(
    view.getByRole('button', { name: 'Add person' }).hasAttribute('disabled'),
  ).toBe(true)
  expect(
    view
      .getByRole('button', { name: 'Remove Bruno Lima' })
      .getAttribute('aria-disabled'),
  ).toBe('true')
})

test('the stack is one trigger named with the number of people', () => {
  const view = draw(
    <PeopleProperty
      {...people}
      display="stack"
      labels={{ count: (count) => `${count} people` }}
      onValueChange={ignore}
      value={['bruno', 'ana']}
    />,
  )

  expect(view.getAllByRole('button')).toHaveLength(1)
  expect(view.getByRole('button').getAttribute('aria-label') ?? '').toContain(
    '2 people',
  )
})

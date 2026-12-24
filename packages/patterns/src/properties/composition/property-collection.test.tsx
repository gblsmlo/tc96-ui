import { afterEach, expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../test/dom')

const { cleanup, render, within } = await import('@testing-library/react')
const { PropertyCollection } = await import('./property-collection')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

const items = [
  {
    defaultVisible: true,
    id: 'status',
    label: 'Status',
    render: () => <span>In progress</span>,
  },
  {
    defaultVisible: true,
    id: 'assignee',
    label: 'Assignee',
    render: () => <span>Ana Souza</span>,
  },
  { id: 'tags', label: 'Tags', render: () => <span>Documents</span> },
]
const labels = {
  error: 'It did not load.',
  loading: 'Loading properties',
  retry: 'Try again',
  trigger: 'Adjust properties',
}
const collection = { ariaLabel: 'Task properties', items, labels }

const textOf = (element: ReactElement) => {
  const text = draw(element).getByRole('group').textContent
  cleanup()
  return text
}

test('starts with the items of defaultVisible, of the collection first', () => {
  expect(textOf(<PropertyCollection {...collection} />)).toBe(
    'In progressAna Souza',
  )
  expect(
    textOf(<PropertyCollection {...collection} defaultVisible={['tags']} />),
  ).toBe('Documents')
  expect(
    textOf(
      <PropertyCollection
        {...collection}
        items={items.map(({ defaultVisible: _, ...item }) => item)}
      />,
    ),
  ).toBe('')
})

test('read only takes the menu and keeps the values', () => {
  const view = draw(<PropertyCollection {...collection} readOnly />)

  expect(view.getByText('In progress')).toBeDefined()
  expect(view.queryByRole('button')).toBeNull()
})

test('loading shows one skeleton for each visible property', () => {
  const view = draw(<PropertyCollection {...collection} loading />)
  const status = view.getByRole('status', { name: 'Loading properties' })

  expect(status.querySelectorAll('[data-slot="skeleton"]')).toHaveLength(2)
  expect(
    view
      .getByRole('group', { name: 'Task properties' })
      .getAttribute('aria-busy'),
  ).toBe('true')
  expect(view.queryByText('In progress')).toBeNull()
  expect(view.queryByRole('button')).toBeNull()
})

test('an error takes the values and offers a retry only with a handler', () => {
  const view = draw(<PropertyCollection {...collection} error />)
  expect(view.getByRole('alert').textContent).toContain('It did not load.')
  expect(view.queryByText('In progress')).toBeNull()
  expect(view.queryByRole('button')).toBeNull()
  cleanup()

  expect(
    draw(<PropertyCollection {...collection} error onRetry={() => undefined} />)
      .getAllByRole('button')
      .map((button) => button.textContent),
  ).toEqual(['Try again'])
})

test('loading wins over an error', () => {
  const view = draw(<PropertyCollection {...collection} error loading />)

  expect(view.getByRole('status')).toBeDefined()
  expect(view.queryByRole('alert')).toBeNull()
})

test('its row has no variant, and no name without a label', () => {
  const row = draw(
    <PropertyCollection items={items} labels={labels} />,
  ).getByRole('group')

  expect(row.dataset.slot).toBe('property-collection')
  expect(row.hasAttribute('data-variant')).toBe(false)
  expect(row.hasAttribute('aria-label')).toBe(false)
})

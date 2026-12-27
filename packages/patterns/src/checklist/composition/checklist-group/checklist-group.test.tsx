import { expect, test } from 'bun:test'
import type { ChecklistGroupProps } from '../../types'

await import('../../test/dom')

const { renderToString } = await import('react-dom/server')
const { ChecklistGroup } = await import('./checklist-group')

const noop = () => undefined

const draw = (props: Partial<ChecklistGroupProps> = {}) => {
  const root = document.createElement('div')
  root.innerHTML = renderToString(
    <ChecklistGroup
      ariaLabel="Steps"
      items={[
        { completed: false, id: 'first', title: 'First step' },
        { completed: true, id: 'second', title: 'Second step' },
      ]}
      newItemTitle=""
      onCreate={noop}
      onItemCompletionChange={noop}
      onItemMove={noop}
      onItemRename={noop}
      onNewItemTitleChange={noop}
      {...props}
    />,
  )
  return root
}

const filter = (filterValues: Record<string, string[]>) => ({
  filterLabel: 'Filters',
  filters: [
    {
      allLabel: 'All',
      id: 'status',
      label: 'Status',
      options: [
        { label: 'Required', value: 'required' },
        { label: 'Optional', value: 'optional' },
      ],
    },
  ],
  filterValues,
  label: 'Filter steps',
  onFilterValuesChange: noop,
})

const triggerOf = (root: Element) =>
  root.querySelector('[data-slot="checklist-trigger"]')

test('the header names the group and counts the completed items', () => {
  const heading = draw().querySelector('h2')

  expect(heading?.textContent).toContain('Steps')
  expect(heading?.textContent).toContain('1/2')
  expect(heading?.textContent).toContain('1 of 2 completed')
})

test('the chevron follows the title, or comes before it', () => {
  const chevronIsFirst = (props?: Partial<ChecklistGroupProps>) =>
    draw(props).querySelector('h2 button')?.firstElementChild?.tagName === 'svg'

  expect(chevronIsFirst()).toBe(false)
  expect(chevronIsFirst({ chevron: 'start' })).toBe(true)
})

test('an empty group with the add button hides the list', () => {
  const root = draw({ emptyState: 'add-button', items: [] })

  expect(triggerOf(root)?.textContent).toBe('Add steps')
  expect(root.querySelector('h2')).toBeNull()
})

test('a filter that narrows keeps the group with no items', () => {
  const empty = { emptyState: 'add-button', items: [] } as const

  expect(
    triggerOf(draw({ ...empty, filter: filter({ status: ['open'] }) })),
  ).toBeNull()
  expect(triggerOf(draw({ ...empty, filter: filter({}) }))).not.toBeNull()
})

test('the add action can be left out of the header', () => {
  const addAction = 'button[aria-label="Add steps"]'

  expect(draw().querySelector(addAction)).not.toBeNull()
  expect(draw({ showAddAction: false }).querySelector(addAction)).toBeNull()
})

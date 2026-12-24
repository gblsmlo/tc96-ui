import { expect, test } from 'bun:test'
import type { ChecklistProps } from '../../types'

await import('../../test/dom')

const { renderToString } = await import('react-dom/server')
const { Checklist } = await import('./checklist')

const noop = () => undefined
const items = [
  { completed: false, id: 'first', title: 'First step' },
  { completed: true, id: 'second', title: 'Second step' },
]

const draw = (props: Partial<ChecklistProps> = {}) => {
  const root = document.createElement('div')
  root.innerHTML = renderToString(
    <Checklist
      ariaLabel="Steps"
      items={items}
      newItemTitle=""
      onCreate={noop}
      onItemCompletionChange={noop}
      onItemMove={noop}
      onItemRename={noop}
      onNewItemTitleChange={noop}
      timeZone="UTC"
      title="Steps"
      {...props}
    />,
  )
  return root
}

const dueIn = (days: number) => {
  const date = new Date()
  date.setUTCHours(12, 0, 0, 0)
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString()
}

const progressOf = (root: Element) => root.querySelector('[role="progressbar"]')

test('the header counts the completed items', () => {
  const progress = progressOf(draw())

  expect(progress?.getAttribute('aria-label')).toBe('1 of 2 completed')
  expect(progress?.getAttribute('aria-valuenow')).toBe('1')
  expect(progress?.getAttribute('aria-valuemax')).toBe('2')
  expect(progress?.textContent).toBe('1/2')
})

test('without a title there is no header and no count', () => {
  const root = draw({ title: null })

  expect(root.querySelector('[data-slot="checklist-header"]')).toBeNull()
  expect(progressOf(root)).toBeNull()
})

test('an empty list draws the draft with no progress and no checkbox', () => {
  const root = draw({ items: [], newItemTitle: 'New step' })

  expect(root.querySelector('input[aria-label="New item"]')).not.toBeNull()
  expect(progressOf(root)).toBeNull()
  expect(root.querySelector('[role="checkbox"]')).toBeNull()
})

test('a title that opens the item is a button and not a field', () => {
  const root = draw({ onItemClick: noop })

  expect(
    root.querySelector('button[aria-label="Open First step"]'),
  ).not.toBeNull()
  expect(root.querySelector('[aria-label="Title: First step"]')).toBeNull()
})

test('undefined hides the metadata and null shows it empty', () => {
  const root = draw({
    items: [
      { completed: false, id: 'bare', title: 'Bare' },
      {
        authorId: null,
        completed: false,
        dueDate: null,
        id: 'empty',
        title: 'Empty',
      },
    ],
    readOnly: true,
  })
  const [bare, empty] = root.querySelectorAll('[data-slot="checklist-item"]')

  expect(bare?.querySelector('[data-slot="checklist-actions"]')).toBeNull()
  expect(empty?.textContent).toContain('No due date')
  expect(empty?.querySelector('[aria-label^="Author"]')).not.toBeNull()
})

test('a due date marks its status and names the near days', () => {
  const dates = [dueIn(-3), dueIn(-1), dueIn(0), dueIn(3), null]
  const root = draw({
    items: dates.map((dueDate, index) => ({
      completed: false,
      dueDate,
      id: `item-${index}`,
      title: `Item ${index}`,
    })),
    readOnly: true,
  })
  const due = [...root.querySelectorAll('[data-due]')]

  expect(due.map((item) => item.getAttribute('data-due'))).toEqual([
    'overdue',
    'overdue',
    'today',
    'upcoming',
    'upcoming',
  ])
  expect(due[1]?.textContent).toContain('Yesterday')
  expect(due[2]?.textContent).toContain('Today')
})

test('a single item cannot be moved', () => {
  const handleOf = (root: Element) =>
    root.querySelector('[data-slot="checklist-drag-handle"]')

  expect(handleOf(draw())?.hasAttribute('disabled')).toBe(false)
  expect(
    handleOf(draw({ items: items.slice(0, 1) }))?.hasAttribute('disabled'),
  ).toBe(true)
})

test('read only draws no handle and no draft', () => {
  const root = draw({ readOnly: true })

  expect(root.querySelector('[data-slot="checklist-drag-handle"]')).toBeNull()
  expect(root.querySelector('[data-slot="checklist-draft-item"]')).toBeNull()
})

import { expect, test } from 'bun:test'
import type { CollectionToolbarProps } from './collection-toolbar'

await import('../view-settings/test/dom')

const { renderToString } = await import('react-dom/server')
const { CollectionToolbar, CollectionToolbarGroup } =
  await import('./collection-toolbar')
const {
  CollectionToolbarDescription,
  CollectionToolbarHeading,
  CollectionToolbarTitle,
} = await import('./collection-toolbar-heading')

const draw = (props: CollectionToolbarProps) => {
  const root = document.createElement('div')
  root.innerHTML = renderToString(<CollectionToolbar {...props} />)
  const toolbar = root.querySelector('[role="toolbar"]')
  if (!toolbar) throw new Error('The toolbar did not render.')
  return toolbar
}

const drawHeading = (description: string) =>
  draw({
    left: (
      <CollectionToolbarHeading>
        <CollectionToolbarTitle>Tasks</CollectionToolbarTitle>
        <CollectionToolbarDescription>
          {description}
        </CollectionToolbarDescription>
      </CollectionToolbarHeading>
    ),
  }).querySelector('[data-slot="collection-toolbar-heading"]')

test('draws the slots in the order left, center and right', () => {
  const toolbar = draw({ center: 'center', left: 'left', right: 'right' })

  expect([...toolbar.children].map((slot) => slot.textContent)).toEqual([
    'left',
    'center',
    'right',
  ])
  for (const slot of ['left', 'center', 'right'])
    expect(toolbar.hasAttribute(slot)).toBe(false)
})

test('the title is an h2 above the description', () => {
  const heading = drawHeading('What the team works on')

  expect(heading?.querySelector('h2')?.textContent).toBe('Tasks')
  expect(heading?.querySelector('h2 + p')?.textContent).toBe(
    'What the team works on',
  )
})

test('an empty description draws no line', () => {
  expect(drawHeading('')?.children).toHaveLength(1)
})

test('a named group gathers its controls', () => {
  const group = draw({
    left: (
      <CollectionToolbarGroup aria-label="Dates">
        <button type="button">Today</button>
      </CollectionToolbarGroup>
    ),
  }).querySelector('[role="group"][aria-label="Dates"]')

  expect(group?.querySelectorAll('button')).toHaveLength(1)
})

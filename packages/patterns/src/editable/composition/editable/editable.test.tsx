import { expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { renderToString } = await import('react-dom/server')
const { Editable, EditableField, EditableLabel } = await import('./editable')

const render = (element: ReactElement) => {
  const root = document.createElement('div')
  root.innerHTML = renderToString(element)
  return root
}

test('carries the value in a hidden input under the form name', () => {
  const root = render(<Editable name="title" value="Form value" />)
  const input = root.querySelector('input[type="hidden"]')

  expect(input?.getAttribute('name')).toBe('title')
  expect(input?.getAttribute('value')).toBe('Form value')
})

test('a read-only field is text, with the placeholder when empty', () => {
  const root = render(
    <Editable placeholder="No title" readOnly>
      <EditableField />
    </Editable>,
  )

  expect(root.querySelector('input, textarea')).toBeNull()
  expect(root.textContent).toBe('No title')
})

test('the field takes its name from the label, or from its own aria-label', () => {
  const labelled = render(
    <Editable>
      <EditableLabel>Title</EditableLabel>
      <EditableField />
    </Editable>,
  )
  const labelId = labelled.querySelector('label')?.id
  const own = render(
    <Editable>
      <EditableField aria-label="Name" />
    </Editable>,
  ).querySelector('input')

  expect(labelId).toBeTruthy()
  expect(labelled.querySelector('input')?.getAttribute('aria-labelledby')).toBe(
    labelId as string,
  )
  expect(own?.getAttribute('aria-label')).toBe('Name')
  expect(own?.hasAttribute('aria-labelledby')).toBe(false)
})

import { afterEach, expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { cleanup, render, within } = await import('@testing-library/react')
const { EditableText } = await import('./editable-text')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

const title = {
  ariaLabel: 'Title',
  onCommit: () => undefined,
  placeholder: 'Untitled',
  value: '',
}

test('takes the focus on mount only with autoFocus', () => {
  const resting = draw(<EditableText {...title} />).getByRole('textbox')
  expect(document.activeElement).not.toBe(resting)
  cleanup()

  const focused = draw(<EditableText {...title} autoFocus />).getByRole(
    'textbox',
  )
  expect(document.activeElement).toBe(focused)
  expect(focused.hasAttribute('data-editing')).toBe(true)
})

test('an empty value shows the placeholder in the named field', () => {
  const field = draw(<EditableText {...title} />).getByRole<HTMLInputElement>(
    'textbox',
    { name: 'Title' },
  )

  expect(field.value).toBe('')
  expect(field.placeholder).toBe('Untitled')
  expect(field.hasAttribute('data-empty')).toBe(true)
})

test('read only is text, with no field', () => {
  const view = draw(<EditableText {...title} readOnly value={null} />)

  expect(view.getByText('Untitled')).toBeDefined()
  expect(view.queryByRole('textbox')).toBeNull()
})

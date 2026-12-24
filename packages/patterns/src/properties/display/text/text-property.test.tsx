import { afterEach, expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { cleanup, render, within } = await import('@testing-library/react')
const { TextProperty } = await import('./text-property')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

const Glyph = () => <svg data-testid="glyph" />
const text = {
  ariaLabel: 'Email',
  labels: { copy: 'Copy email', fallback: 'No email' },
  value: 'ana@example.com',
}

test('is a named image of its value, with the icon it is given', () => {
  const view = draw(<TextProperty {...text} icon={Glyph} />)

  expect(
    view.getByRole('img', { name: 'Email: ana@example.com' }).textContent,
  ).toBe('ana@example.com')
  expect(view.getByTestId('glyph')).toBeDefined()
})

test('copy is a button inside the named group, and leaves with the value', () => {
  const group = draw(<TextProperty {...text} copyable />).getByRole('group', {
    name: 'Email: ana@example.com',
  })
  expect(
    within(group).getByRole('button', { name: 'Copy email' }),
  ).toBeDefined()
  cleanup()

  const empty = draw(<TextProperty {...text} copyable value="" />)
  expect(empty.getByText('No email')).toBeDefined()
  expect(empty.queryByRole('button')).toBeNull()
})

test('an empty value shows the fallback', () => {
  const { container } = render(<TextProperty {...text} value={null} />)

  expect(container.textContent).toBe('No email')
  expect(container.querySelector('[data-empty="true"]')).not.toBeNull()
})

test('the inline field names itself and takes no focus on mount', () => {
  const field = draw(
    <TextProperty
      {...text}
      editing="inline"
      onCommit={() => undefined}
      value=""
    />,
  ).getByRole('textbox', { name: 'Email' })

  expect(document.activeElement).not.toBe(field)
})

test('disabled leaves the value and no way to edit it', () => {
  const view = draw(
    <TextProperty
      {...text}
      disabled
      editing="inline"
      onCommit={() => undefined}
      value=""
    />,
  )

  expect(view.getByText('No email')).toBeDefined()
  expect(view.queryByRole('button')).toBeNull()
  expect(view.queryByRole('textbox')).toBeNull()
})

import { afterEach, expect, spyOn, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { cleanup, fireEvent, render, waitFor, within } =
  await import('@testing-library/react')
const clipboard = await import('@tc96/core/helpers/clipboard')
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

test('a copy is confirmed only when the clipboard takes it', async () => {
  const write = spyOn(clipboard, 'copyToClipboard')
  try {
    const button = draw(<TextProperty {...text} copyable />).getByRole(
      'button',
      { name: 'Copy email' },
    )

    write.mockReturnValueOnce(Promise.reject(new Error('denied')))
    fireEvent.click(button)
    await Promise.resolve()
    expect(button.hasAttribute('data-copied')).toBe(false)

    write.mockReturnValueOnce(Promise.resolve())
    fireEvent.click(button)
    await waitFor(() => expect(button.dataset.copied).toBe('true'))
    expect(write).toHaveBeenLastCalledWith('ana@example.com')
  } finally {
    write.mockRestore()
  }
})

test('a value that is not whole on screen copies what the app gives', async () => {
  const write = spyOn(clipboard, 'copyToClipboard').mockReturnValue(
    Promise.resolve(),
  )
  try {
    const whole = Promise.resolve('123.456.789-09')
    const draws = [
      { copyText: () => whole, copied: whole },
      { copyText: () => undefined, copied: '***.456.***-**' },
    ]
    for (const { copied, copyText } of draws) {
      const view = draw(
        <TextProperty
          {...text}
          copyable
          copyText={copyText}
          value="***.456.***-**"
        />,
      )
      fireEvent.click(view.getByRole('button', { name: 'Copy email' }))
      expect(write).toHaveBeenLastCalledWith(copied)
      await waitFor(() =>
        expect(view.getByRole('button').dataset.copied).toBe('true'),
      )
      cleanup()
    }
  } finally {
    write.mockRestore()
  }
})

test('an empty value shows the fallback', () => {
  const { container } = render(<TextProperty {...text} value={null} />)

  expect(container.textContent).toBe('No email')
  expect(container.querySelector('[data-empty="true"]')).not.toBeNull()
})

test('the button that adds a value keeps the variant', () => {
  const button = draw(
    <TextProperty {...text} onCommit={() => {}} value={null} variant="plain" />,
  ).getByRole('button')

  expect(button.dataset.variant).toBe('plain')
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

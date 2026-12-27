import { describe, expect, jest, test } from '@jest/globals'
import { selectPartNames, selectSizeNames } from '@tc96/core/contracts/select'
import { fireEvent, render, screen } from '@testing-library/react-native'
import * as select from './select'
import { ThemeField, ThemeSelect } from './select-fixtures'

const trigger = () => screen.getByRole('combobox')

describe('Select', () => {
  test('exports every part of the contract', () => {
    for (const name of selectPartNames)
      expect(select[name]).toBeInstanceOf(Function)
  })

  test('opens the list, chooses an option and closes', async () => {
    const onValueChange = jest.fn()
    await render(<ThemeSelect onValueChange={onValueChange} />)
    expect(trigger()).toHaveTextContent('Choose a theme')
    expect(screen.queryByRole('radio')).toBeNull()
    await fireEvent.press(trigger())
    await fireEvent.press(screen.getByRole('radio', { name: 'Dark' }))
    expect(onValueChange.mock.calls).toEqual([['dark']])
    expect(screen.queryByRole('radio')).toBeNull()
    expect(trigger()).toHaveTextContent('Dark')
  })

  test('marks the chosen option, and choosing it again only closes', async () => {
    const onValueChange = jest.fn()
    await render(
      <ThemeSelect
        defaultOpen
        defaultValue="dark"
        onValueChange={onValueChange}
      />,
    )
    const chosen = screen.getByRole('radio', { checked: true, name: 'Dark' })
    await fireEvent.press(chosen)
    expect(onValueChange).not.toHaveBeenCalled()
    expect(screen.queryByRole('radio')).toBeNull()
  })

  test('takes the labels from a record too', async () => {
    await render(<ThemeSelect items={{ dark: 'Night' }} value="dark" />)
    expect(trigger()).toHaveTextContent('Night')
  })

  test('follows the caller when controlled', async () => {
    await render(<ThemeSelect value="light" />)
    await fireEvent.press(trigger())
    await fireEvent.press(screen.getByRole('radio', { name: 'Dark' }))
    expect(trigger()).toHaveTextContent('Light')
  })

  test('a disabled option ignores presses', async () => {
    const onValueChange = jest.fn()
    await render(
      <ThemeSelect
        defaultOpen
        disabledOption="dark"
        onValueChange={onValueChange}
      />,
    )
    await fireEvent.press(screen.getByRole('radio', { disabled: true }))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  test('disabled does not open', async () => {
    await render(<ThemeSelect disabled />)
    await fireEvent.press(trigger())
    expect(screen.queryByRole('radio')).toBeNull()
  })

  test('a field names it, and the chosen option is its value', async () => {
    await render(<ThemeField defaultValue="dark" invalid />)
    const { props } = screen.getByRole('combobox', { name: 'Theme' })
    expect(props.accessibilityValue).toEqual({ text: 'Dark' })
    expect(props.accessibilityHint).toBe('Choose a theme to continue.')
    await fireEvent.press(screen.getByText('Theme'))
    expect(screen.getAllByRole('radio')).toHaveLength(3)
  })

  test('answers touches over at least 44 points at every size', async () => {
    for (const size of selectSizeNames) {
      const { unmount } = await render(<ThemeSelect trigger={{ size }} />)
      const { className, hitSlop } = trigger().props
      const height = Number(/min-h-([\d.]+)/.exec(className)?.[1]) * 4
      expect(height + 2 * hitSlop).toBeGreaterThanOrEqual(44)
      await unmount()
    }
  })
})

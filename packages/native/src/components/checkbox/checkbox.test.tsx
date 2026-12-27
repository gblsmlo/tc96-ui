import { describe, expect, jest, test } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react-native'
import { Checkbox } from './checkbox'

const label = 'Send me product updates'

describe('Checkbox', () => {
  test('toggles on press when it keeps its own state', async () => {
    const onCheckedChange = jest.fn()
    await render(
      <Checkbox aria-label={label} onCheckedChange={onCheckedChange} />,
    )
    await fireEvent.press(
      screen.getByRole('checkbox', { checked: false, name: label }),
    )
    expect(onCheckedChange).toHaveBeenLastCalledWith(true)
    await fireEvent.press(screen.getByRole('checkbox', { checked: true }))
    expect(onCheckedChange).toHaveBeenLastCalledWith(false)
    expect(screen.getByRole('checkbox', { checked: false })).toBeTruthy()
  })

  test('starts checked with defaultChecked', async () => {
    await render(<Checkbox defaultChecked />)
    expect(screen.getByRole('checkbox', { checked: true })).toBeTruthy()
  })

  test('follows the caller when controlled', async () => {
    const onCheckedChange = jest.fn()
    await render(<Checkbox checked={false} onCheckedChange={onCheckedChange} />)
    await fireEvent.press(screen.getByRole('checkbox'))
    expect(onCheckedChange).toHaveBeenLastCalledWith(true)
    expect(screen.getByRole('checkbox', { checked: false })).toBeTruthy()
  })

  test('indeterminate is announced as mixed, also after a press', async () => {
    const onCheckedChange = jest.fn()
    await render(<Checkbox indeterminate onCheckedChange={onCheckedChange} />)
    await fireEvent.press(screen.getByRole('checkbox', { checked: 'mixed' }))
    expect(onCheckedChange).toHaveBeenLastCalledWith(true)
    expect(screen.getByRole('checkbox', { checked: 'mixed' })).toBeTruthy()
  })

  test('disabled ignores presses and is announced as disabled', async () => {
    const onCheckedChange = jest.fn()
    await render(<Checkbox disabled onCheckedChange={onCheckedChange} />)
    await fireEvent.press(screen.getByRole('checkbox', { disabled: true }))
    expect(onCheckedChange).not.toHaveBeenCalled()
  })

  test('answers touches over at least 44 points', async () => {
    await render(<Checkbox />)
    const { className, hitSlop } = screen.getByRole('checkbox').props
    expect(className).toContain('size-4.5')
    expect(18 + 2 * hitSlop).toBeGreaterThanOrEqual(44)
  })
})

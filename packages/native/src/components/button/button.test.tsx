import { describe, expect, jest, test } from '@jest/globals'
import {
  buttonSizeNames,
  buttonVariantNames,
} from '@tc96/core/contracts/button'
import { fireEvent, render, screen } from '@testing-library/react-native'
import { StyleSheet } from 'react-native'
import { Text } from '../text'
import { Button, buttonVariants } from './button'

describe('Button', () => {
  test('is announced as a button named by its label', async () => {
    await render(<Button>Save</Button>)
    expect(screen.getByRole('button', { name: 'Save' })).toBeTruthy()
  })

  test('calls onPress', async () => {
    const onPress = jest.fn()
    await render(<Button onPress={onPress}>Save</Button>)
    await fireEvent.press(screen.getByRole('button'))
    expect(onPress).toHaveBeenCalledTimes(1)
  })

  test('disabled ignores presses and is announced as disabled', async () => {
    const onPress = jest.fn()
    await render(
      <Button disabled onPress={onPress}>
        Save
      </Button>,
    )
    await fireEvent.press(screen.getByRole('button'))
    expect(onPress).not.toHaveBeenCalled()
    expect(screen.getByRole('button', { disabled: true })).toBeTruthy()
  })

  test('loading ignores presses, is announced as busy and keeps its name', async () => {
    const onPress = jest.fn()
    await render(
      <Button loading onPress={onPress}>
        Save
      </Button>,
    )
    const button = screen.getByRole('button', { busy: true, name: 'Save' })
    await fireEvent.press(button)
    expect(onPress).not.toHaveBeenCalled()
  })

  test('loading does not dim the button as disabled does', async () => {
    await render(<Button loading>Save</Button>)
    expect(screen.getByRole('button').props.className).not.toContain(
      'opacity-64',
    )
  })

  test('answers touches over at least 44 points at every size', async () => {
    const scale: Record<string, number> = { 8: 32, 9: 36, 10: 40, 11: 44 }
    for (const size of buttonSizeNames) {
      const { unmount } = await render(<Button size={size}>Save</Button>)
      const { className, hitSlop } = screen.getByRole('button').props
      const step = /(?:^| )(?:h|size)-(\d+)/.exec(className)?.[1] ?? ''
      expect((scale[step] ?? 0) + 2 * hitSlop).toBeGreaterThanOrEqual(44)
      await unmount()
    }
  })

  test('gives its label color to text that inherits', async () => {
    await render(
      <Button variant="destructive">
        <Text foreground="inherit">Delete</Text>
      </Button>,
    )
    expect(screen.getByText('Delete').props.className).toContain('text-white')
  })

  test('styles every variant of the contract differently', () => {
    const classes = buttonVariantNames.map((variant) =>
      buttonVariants({ variant }),
    )
    expect(new Set(classes).size).toBe(buttonVariantNames.length)
  })

  test('takes a style from the caller', async () => {
    await render(<Button style={{ marginTop: 8 }}>Save</Button>)
    expect(
      StyleSheet.flatten(screen.getByRole('button').props.style),
    ).toMatchObject({ marginTop: 8 })
  })
})

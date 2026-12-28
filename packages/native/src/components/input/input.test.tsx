import { describe, expect, jest, test } from '@jest/globals'
import { inputSizeNames } from '@tc96/core/contracts/input'
import { fireEvent, render, screen } from '@testing-library/react-native'
import * as React from 'react'
import type { TextInput } from 'react-native'
import { Input, inputVariants } from './input'

describe('Input', () => {
  test('is found by its name and gives the typed value', async () => {
    const onChangeText = jest.fn()
    await render(<Input aria-label="Email" onChangeText={onChangeText} />)
    await fireEvent.changeText(screen.getByLabelText('Email'), 'ana@tc96.dev')
    expect(onChangeText).toHaveBeenCalledWith('ana@tc96.dev')
  })

  test('shows the value and the placeholder it receives', async () => {
    await render(
      <>
        <Input placeholder="ana@example.com" />
        <Input defaultValue="ana" />
      </>,
    )
    expect(screen.getByPlaceholderText('ana@example.com')).toBeTruthy()
    expect(screen.getByDisplayValue('ana')).toBeTruthy()
  })

  test('disabled ignores typing and is announced as disabled', async () => {
    const onChangeText = jest.fn()
    await render(
      <Input aria-label="Email" disabled onChangeText={onChangeText} />,
    )
    const input = screen.getByLabelText('Email')
    await fireEvent.changeText(input, 'ana')
    expect(onChangeText).not.toHaveBeenCalled()
    expect(input.props.accessibilityState).toMatchObject({ disabled: true })
  })

  test('gives its ref to the caller, to move the focus', async () => {
    const ref = React.createRef<React.ComponentRef<typeof TextInput>>()
    await render(<Input ref={ref} />)
    expect(typeof ref.current?.focus).toBe('function')
  })

  test('answers touches over at least 44 points at every size', async () => {
    const scale: Record<string, number> = { 8: 32, 9: 36, 10: 40 }
    for (const size of inputSizeNames) {
      const { unmount } = await render(<Input aria-label="Email" size={size} />)
      const { className, hitSlop } = screen.getByLabelText('Email').props
      const step = /(?:^| )h-(\d+)/.exec(className)?.[1] ?? ''
      expect((scale[step] ?? 0) + 2 * hitSlop).toBeGreaterThanOrEqual(44)
      await unmount()
    }
  })

  test('styles an invalid value differently', () => {
    expect(inputVariants({ invalid: true })).not.toBe(inputVariants())
  })
})
